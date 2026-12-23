/* Motor de búsqueda de la demo. Corre en un Web Worker, dentro del navegador.
   Etapa 1: un modelo de embeddings (multilingual-e5-small) trae los fragmentos más parecidos.
   Etapa 2: un cross-encoder lee pregunta y fragmento juntos y los reordena.
   Los vectores de la ley ya vienen calculados; aquí solo se calcula el de la pregunta. */
import { env, pipeline, AutoTokenizer, AutoModelForSequenceClassification } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js';

env.allowLocalModels = false;
const DIM = 384;
const CANDIDATOS = 12;
/* Si el mejor puntaje queda por debajo, se avisa que la ley quizá no trata el tema.
   Se eligió con 62 preguntas y se comprobó con otras 40. */
const COINCIDENCIA_MINIMA = -1.8;
let ley, vec, normas, extractor, tok, reord;

const orden = (p) => p.map((_, i) => i).sort((a, b) => p[b] - p[a]);

async function iniciar() {
  const base = new URL('.', self.location.href);
  const archivos = {};
  const avance = (p) => {
    if (p.status !== 'progress' || !p.total) return;
    archivos[p.name + p.file] = [p.loaded, p.total];
    const v = Object.values(archivos);
    postMessage({ tipo: 'avance', listo: v.reduce((s, x) => s + x[0], 0), total: v.reduce((s, x) => s + x[1], 0) });
  };
  const [a, b] = await Promise.all([fetch(new URL('ley.json?v=3', base)).then((r) => r.json()), fetch(new URL('vectores.bin?v=3', base)).then((r) => r.arrayBuffer())]);
  ley = a; vec = new Int8Array(b);
  normas = ley.map((_, i) => { let s = 0; for (let j = 0; j < DIM; j++) s += vec[i * DIM + j] ** 2; return Math.sqrt(s); });
  const R = 'cross-encoder/mmarco-mMiniLMv2-L12-H384-v1';
  [extractor, tok, reord] = await Promise.all([
    pipeline('feature-extraction', 'Xenova/multilingual-e5-small', { dtype: 'q8', device: 'wasm', progress_callback: avance }),
    AutoTokenizer.from_pretrained(R),
    AutoModelForSequenceClassification.from_pretrained(R, { dtype: 'fp32', device: 'wasm', model_file_name: 'model_quint8_avx2', progress_callback: avance }),
  ]);
  postMessage({ tipo: 'listo' });
}

async function similitud(q) {
  const e = (await extractor('query: ' + q, { pooling: 'mean', normalize: true })).data;
  return ley.map((_, i) => { let s = 0; for (let j = 0; j < DIM; j++) s += e[j] * vec[i * DIM + j]; return s / normas[i]; });
}
async function calificar(q, ids) {
  const out = [];
  for (let i = 0; i < ids.length; i += 6) {
    const g = ids.slice(i, i + 6);
    const x = tok(g.map(() => q), { text_pair: g.map((k) => ley[k].t + '\n' + ley[k].n), padding: true, truncation: true, max_length: 512 });
    const { logits } = await reord(x); out.push(...logits.data);
    postMessage({ tipo: 'leyendo', n: Math.min(i + 6, ids.length), de: ids.length });
  }
  return out;
}
async function buscar(q, alPrimero) {
  const s = await similitud(q), ov = orden(s), ids = ov.slice(0, CANDIDATOS);
  if (alPrimero) alPrimero(ids, s);
  const p = await calificar(q, ids);
  return { ids: ids.map((k, i) => [k, p[i]]).sort((a, b) => b[1] - a[1]), ov, s };
}
/* Un artículo largo se parte en varios fragmentos: se muestra el mejor de cada artículo. */
function porArticulo(ids, s, n = 3) {
  const vistos = new Set(), out = [];
  for (const k of ids) {
    if (vistos.has(ley[k].a)) continue;
    vistos.add(ley[k].a); out.push({ ...ley[k], s: s[k] });
    if (out.length === n) break;
  }
  return out;
}

/* Mide la búsqueda con preguntas que ya tienen su artículo verificado.
   Se cuenta por artículo: dos fragmentos del mismo no ocupan dos lugares. */
async function evaluar(preg) {
  const filas = [];
  const pos = (l, ok) => { const i = [...new Set(l.map((k) => ley[k].a))].findIndex((a) => ok.includes(a)); return i < 0 ? 999 : i + 1; };
  for (const { pregunta: q, articulos: ok = [], grupo = 'original' } of preg) {
    const t = performance.now(), r = await buscar(q);
    filas.push({ q, grupo, embeddings: pos(r.ov, ok), final: pos(r.ids.map((x) => x[0]), ok), puntaje: +r.ids[0][1].toFixed(2), ms: Math.round(performance.now() - t) });
    postMessage({ tipo: 'eval', filas });
  }
  const m = {}, con = filas.filter((f) => f.grupo !== 'sin respuesta');
  for (const g of ['total', ...new Set(con.map((f) => f.grupo))]) for (const k of ['embeddings', 'final']) {
    const f = con.filter((x) => g === 'total' || x.grupo === g), n = (c) => f.filter((x) => x[k] <= c).length;
    m[g + ' · ' + k] = { n: f.length, r1: n(1), r3: n(3), r5: n(5), r12: n(12), mrr: +(f.reduce((s, x) => s + (x[k] <= 5 ? 1 / x[k] : 0), 0) / f.length).toFixed(3) };
  }
  postMessage({ tipo: 'eval', filas, m });
}

const arranque = iniciar().catch((e) => postMessage({ tipo: 'error', texto: String(e) }));
onmessage = async ({ data }) => {
  await arranque;
  try {
    if (data.tipo === 'evaluar') return evaluar(data.preguntas);
    const t = performance.now();
    const r = await buscar(data.q, (ids, sim) => postMessage({ tipo: 'primero', id: data.id, salida: porArticulo(ids, sim) }));
    postMessage({ tipo: 'respuesta', id: data.id, salida: porArticulo(r.ids.map((x) => x[0]), r.s), debil: r.ids[0][1] < COINCIDENCIA_MINIMA, ms: performance.now() - t });
  } catch (e) { postMessage({ tipo: 'error', texto: String(e) }); }
};
