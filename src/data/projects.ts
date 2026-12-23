import type { Project } from './types';

/* Cada proyecto apunta directo a su carpeta o a su propio repositorio.

   Un `repo` en null se pinta sin enlace y con la etiqueta "repo pendiente",
   en vez de fingir un link roto. */
const PORTAFOLIO = 'https://github.com/CatoXP/portfolio-data-science';
const SLIDES = (nombre: string) => `${import.meta.env.BASE_URL}presentaciones/${nombre}/`;
const PROYECTO = (ruta: string) => `${PORTAFOLIO}/tree/main/${ruta}`;

export const PROJECTS: readonly Project[] = [
  {
    title: 'Asistente de regulación bancaria (RAG)',
    desc: 'Sistema RAG que responde consultas sobre la Ley de Instituciones de Crédito y muestra el artículo que respalda cada respuesta. Encuentra el artículo correcto entre los cinco primeros en 62 de 82 preguntas. Demo dentro del navegador, sin servidor.',
    metric: 'Recall@5 76% · 82 preguntas',
    stack: ['Python', 'RAG', 'ChromaDB', 'Gemma 3'],
    repo: PROYECTO('01-ia-engineering/rag-regulacion-bancaria'),
    demo: `${import.meta.env.BASE_URL}asistente/`,
    slides: SLIDES('rag-regulacion-bancaria'),
  },
  {
    title: 'Home Credit · GCI World 2026',
    desc: 'Ensamble de cuatro modelos para ordenar a solicitantes por riesgo de impago, en la competencia del Matsuo-Iwasawa Lab (UTokyo). Recuperé el plazo y la tasa ocultos de cada crédito con la fórmula de anualidades e identifiqué solicitudes de la misma persona.',
    metric: 'AUC 0.774 · leaderboard',
    stack: ['Python', 'LightGBM', 'XGBoost', 'CatBoost'],
    repo: PROYECTO('02-machine-learning/home-credit-default-risk-gci-utokyo'),
    slides: SLIDES('home-credit'),
  },
  {
    title: 'Credit scoring',
    desc: 'Riesgo de incumplimiento a dos años sobre 150,000 clientes. LightGBM con validación cruzada, probabilidades calibradas, umbral elegido con validación y explicación por cliente con SHAP.',
    metric: 'AUC 0.870',
    stack: ['Python', 'LightGBM', 'scikit-learn', 'SHAP'],
    repo: PROYECTO('02-machine-learning/credit-scoring-predicting'),
    slides: SLIDES('credit-scoring'),
  },
  {
    title: 'Traductor de subtítulos en vivo',
    desc: 'Aplicación de escritorio que lee subtítulos en inglés de la pantalla, los traduce sin conexión y los muestra en español sobre el video. Separa turnos y oraciones antes de traducir, y solo vuelve a leer cuando el texto cambia.',
    metric: '92% leídos sin error',
    stack: ['Python', 'OCR', 'CTranslate2', 'Tkinter'],
    repo: PROYECTO('01-ia-engineering/traductor-subtitulos-live'),
    slides: SLIDES('traductor'),
  },
  {
    title: 'Detección de bovinos',
    desc: 'Detector de ganado en imágenes y video con un dataset propio de 391 imágenes. Una auditoría encontró 22 imágenes sin etiquetar; se corrigieron y el modelo se evaluó en 40 imágenes de prueba.',
    metric: 'mAP50 0.91',
    stack: ['Python', 'YOLOv8', 'OpenCV', 'React'],
    repo: 'https://github.com/CatoXP/deteccion-bovinos-cnn',
    slides: SLIDES('bovinos'),
  },
  {
    title: 'Torre del Caribe',
    desc: 'Proyecto en equipo de la UNRC, como responsable técnico: campaña turística guiada por datos para el sur de Quintana Roo. Radar de afluencia, pronóstico a 12 meses, optimización del presupuesto y simulación Monte Carlo.',
    metric: '86% de acierto',
    stack: ['Python', 'Spark', 'Pronóstico', 'Optimización'],
    repo: 'https://github.com/CatoXP/torre-del-caribe-unrc-2026',
    slides: SLIDES('torre-del-caribe'),
  },
];
