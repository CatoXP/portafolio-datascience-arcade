/* Motor de búsqueda de la demo. Corre en un Web Worker, dentro del navegador.
   Etapa 1: embeddings (multilingual-e5-small) + palabras clave (BM25) traen candidatos.
   Etapa 2: un cross-encoder lee pregunta y fragmento juntos y los reordena.
   Los vectores de la ley ya vienen calculados; aquí solo se calcula el de la pregunta. */
import { env, pipeline, AutoTokenizer, AutoModelForSequenceClassification } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js';

env.allowLocalModels = false;
const DIM = 384;
let ley, vec, normas, extractor, tok, reord, idx;

const VACIAS = new Set('de la que el en y a los del se las por un para con no una su al lo como mas o pero sus le ya este si porque esta entre cuando muy sin sobre me hasta hay donde quien desde todo nos uno les ni ese eso ante e esto mi antes yo otro ser puede pueden debe deben cosa cosas alguien cualquiera cuanto quienes cual'.split(' '));
const palabras = (s) => (s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().match(/[a-z0-9]+/g) || [])
  .filter((w) => w.length > 1 && !VACIAS.has(w))
  .map((w) => (w.length > 5 ? w.replace(/(aciones|acion|amientos|amiento|imientos|imiento|adores|ador|ados|adas|ado|ada|idos|idas|ido|ida|ares|ando|iendo|ar|er|ir|es|os|as|an|en|o|a|e|s)$/, '') : w.replace(/s$/, '')));

function crearIndice() {
  const docs = ley.map((d) => palabras(d.t + ' ' + d.n));
  const df = new Map(), tf = docs.map((d) => { const m = new Map(); d.forEach((w) => m.set(w, (m.get(w) || 0) + 1)); m.forEach((_, w) => df.set(w, (df.get(w) || 0) + 1)); return m; });
  const med = docs.reduce((s, d) => s + d.length, 0) / docs.length;
  return { tf, df, largo: docs.map((d) => d.length), med };
}
function porPalabras(q) {
  const N = ley.length, ws = [...new Set(palabras(q))];
  return ley.map((_, i) => ws.reduce((s, w) => {
    const f = idx.tf[i].get(w); if (!f) return s;
    const d = idx.df.get(w);
    return s + Math.log(1 + (N - d + 0.5) / (d + 0.5)) * f * 2.2 / (f + 1.2 * (0.6 + 0.4 * idx.largo[i] / idx.med));
  }, 0));
}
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
  const [a, b] = await Promise.all([fetch(new URL('ley.json', base)).then((r) => r.json()), fetch(new URL('vectores.bin', base)).then((r) => r.arrayBuffer())]);
  ley = a; vec = new Int8Array(b); idx = crearIndice();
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
async function buscar(q, nVec = 20, nPal = 8) {
  const s = await similitud(q), ov = orden(s), op = orden(porPalabras(q));
  const ids = [...new Set([...ov.slice(0, nVec), ...op.slice(0, nPal)])];
  const p = await calificar(q, ids);
  return { ids: ids.map((k, i) => [k, p[i]]).sort((a, b) => b[1] - a[1]), ov, op, s };
}

async function evaluar(preg) {
  const filas = [], m = {};
  const pos = (l, ok) => { const i = l.findIndex((k) => ok.includes(ley[k].a)); return i < 0 ? 999 : i + 1; };
  for (const { pregunta: q, articulos: ok } of preg) {
    const t = performance.now(), r = await buscar(q), ms = Math.round(performance.now() - t);
    const soloVec = r.ids.filter(([k]) => r.ov.slice(0, 20).includes(k)).map((x) => x[0]);
    const f = { vector: pos(r.ov, ok), palabras: pos(r.op, ok), vecReord: pos(soloVec, ok), hibrido: pos(r.ids.map((x) => x[0]), ok), cand: r.ids.length, ms, top: r.ids.slice(0, 3).map(([k, p]) => ley[k].a + '=' + p.toFixed(1)).join(', ') };
    filas.push({ q, ...f }); postMessage({ tipo: 'eval', filas });
  }
  for (const k of ['vector', 'palabras', 'vecReord', 'hibrido']) m[k] = { r5: filas.filter((f) => f[k] <= 5).length, r20: filas.filter((f) => f[k] <= 20).length, mrr: (filas.reduce((s, f) => s + (f[k] <= 5 ? 1 / f[k] : 0), 0) / filas.length).toFixed(2) };
  postMessage({ tipo: 'eval', filas, m });
}

const arranque = iniciar().catch((e) => postMessage({ tipo: 'error', texto: String(e) }));
onmessage = async ({ data }) => {
  await arranque;
  try {
    if (data.tipo === 'evaluar') return evaluar(data.preguntas);
    const t = performance.now(), r = await buscar(data.q), vistos = new Set(), salida = [];
    for (const [k, p] of r.ids) {
      if (vistos.has(ley[k].a)) continue;
      vistos.add(ley[k].a); salida.push({ ...ley[k], p, s: r.s[k] });
      if (salida.length === 3) break;
    }
    postMessage({ tipo: 'respuesta', id: data.id, salida, revisados: r.ids.length, ms: performance.now() - t });
  } catch (e) { postMessage({ tipo: 'error', texto: String(e) }); }
};
