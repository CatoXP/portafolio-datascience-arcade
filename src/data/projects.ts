import type { Project } from './types';

/* Cada proyecto apunta directo a su carpeta o a su propio repositorio.

   Un `repo` en null se pinta sin enlace y con la etiqueta "repo pendiente",
   en vez de fingir un link roto. */
const PORTAFOLIO = 'https://github.com/CatoXP/portfolio-data-science';
const PROYECTO = (ruta: string) => `${PORTAFOLIO}/tree/main/${ruta}`;

export const PROJECTS: readonly Project[] = [
  {
    title: 'Asistente de regulación bancaria (RAG)',
    desc: 'Sistema RAG que responde consultas sobre la Ley de Instituciones de Crédito citando el artículo correspondiente e indica cuando la ley no contiene la respuesta. Ejecución 100% local. Recall@20 de 91% en una evaluación de 22 preguntas.',
    metric: 'Recall@20 91%',
    stack: ['Python', 'RAG', 'ChromaDB', 'Gemma 3'],
    repo: PROYECTO('01-ia-engineering/rag-regulacion-bancaria'),
  },
  {
    title: 'Home Credit · GCI World 2026',
    desc: 'Competencia de machine learning de la Universidad de Tokio (Matsuo-Iwasawa Lab): predecir el impago de 61,500 clientes. Recuperé el plazo y la tasa de interés ocultos despejando la fórmula de anualidades, identifiqué solicitudes de la misma persona y armé un ensamble de cuatro modelos validado sin fuga de datos.',
    metric: 'AUC 0.774 · leaderboard',
    stack: ['Python', 'LightGBM', 'XGBoost', 'CatBoost'],
    repo: PROYECTO('02-machine-learning/home-credit-default-risk-gci-utokyo'),
  },
  {
    title: 'Credit scoring',
    desc: 'Modelo end-to-end de riesgo de incumplimiento sobre el dataset "Give Me Some Credit": limpieza, feature engineering y explicabilidad con SHAP para identificar los factores de riesgo dominantes.',
    metric: 'AUC-ROC 0.861',
    stack: ['Python', 'Pandas', 'scikit-learn', 'SHAP'],
    repo: PROYECTO('02-machine-learning/credit-scoring-predicting'),
  },
  {
    title: 'Traductor de subtítulos en vivo',
    desc: 'Aplicación de escritorio que reconoce subtítulos en inglés mediante OCR, los traduce al español sin conexión y los muestra superpuestos al video en tiempo real.',
    metric: '~230 ms por línea',
    stack: ['Python', 'OCR', 'Argos Translate', 'Tkinter'],
    repo: PROYECTO('01-ia-engineering/traductor-subtitulos-live'),
  },
  {
    title: 'Deserción escolar en la UNRC',
    desc: 'Investigación formal sobre los factores asociados al abandono escolar, con análisis exploratorio y un tablero en Power BI para que el área académica pueda explorar los cortes por su cuenta.',
    stack: ['Python', 'Power BI', 'Estadística'],
    repo: 'https://github.com/CatoXP/desercion-escolar-eda',
  },
  {
    title: 'Detección de bovinos',
    desc: 'Detección de ganado en imágenes y video con YOLOv8 y transfer learning. Dataset propio de 391 imágenes: recolección, limpieza y etiquetado manual. Incluye un prototipo de alerta de fiebre evaluado con datos simulados.',
    metric: 'mAP50 0.85',
    stack: ['Python', 'OpenCV', 'YOLOv8'],
    repo: 'https://github.com/CatoXP/deteccion-bovinos-cnn',
  },
  {
    title: 'Torre del Caribe',
    desc: 'Proyecto en equipo de la UNRC, como responsable técnico: una campaña de turismo hecha con datos para el sur de Quintana Roo. Radar de ocupación, pronóstico a 12 meses y optimización del presupuesto con 8.1 millones de registros de 15 fuentes oficiales.',
    metric: '8.1M registros',
    stack: ['Python', 'Spark', 'Pronóstico', 'Optimización'],
    repo: 'https://github.com/CatoXP/torre-del-caribe-unrc-2026',
  },
];
