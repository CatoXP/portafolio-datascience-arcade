export const PROFILE = {
  /** La palabra que recibe el tratamiento de letras recortadas. */
  heroName: 'URIEL',
  fullName: 'Brandon Uriel García Sánchez',
  aliases: ['CatoXP', 'BUGS'],

  /** Posicionamiento principal. Es lo primero que se lee bajo el nombre. */
  headline: 'Científico de datos · ML & AI Engineering',
  /** Los tres ejes en los que quiero que me lean. */
  roles: ['Inteligencia artificial', 'Machine learning', 'Finanzas'],
  place: 'Ciudad de México',

  bio: [
    'Soy **científico de datos con enfoque en machine learning e ingeniería de IA**. Curso la Licenciatura en Ciencias de Datos para Negocios en la Universidad Nacional Rosario Castellanos (UNRC), en Ciudad de México, con finalización prevista para diciembre de 2028, y cuento con carrera técnica en Programación por el CETIS 3.',
    'Desarrollo **modelos predictivos y sistemas RAG con LLMs** aplicados a finanzas, riesgo crediticio y regulación bancaria. En cada proyecto priorizo tres cosas: una evaluación medible, resultados explicables y documentación clara, incluidas las limitaciones.',
    'Entre mis proyectos está un **asistente de regulación bancaria** que responde consultas sobre la Ley de Instituciones de Crédito citando el artículo correspondiente. Se ejecuta por completo en local y, cuando la ley no contiene la respuesta, lo indica.',
    'Desde mayo de 2026 soy **becario de desarrollo y automatización en HSBC Global Service Centre México**, en el área de reportería regulatoria, donde desarrollo programas en Python para procesos internos y genero reportes mensuales.',
    'Anteriormente fui **administrador de base de datos y BI** en Maxi durante dos años. Optimicé la estructura y las consultas SQL, con una reducción de 30% en los tiempos de procesamiento, y analicé datos históricos de ventas para decisiones de reabastecimiento.',
    'Participé en la competencia de machine learning de **GCI World 2026**, el programa del Matsuo-Iwasawa Lab de la Universidad de Tokio (AUC de 0.774 en el leaderboard público), y formo parte del programa de mentoría **Inroads México**.',
  ],

  facts: [
    { key: 'Enfoque', val: 'IA · Machine learning · Finanzas' },
    { key: 'Ubicación', val: 'Ciudad de México' },
    { key: 'Universidad', val: 'UNRC · 2024–2028' },
    { key: 'Actualmente', val: 'HSBC GSC México' },
    { key: 'Programa', val: 'Inroads México' },
    { key: 'Competencia', val: 'GCI World 2026 · UTokyo' },
    { key: 'Idiomas', val: 'Español nativo · Inglés A2-B1' },
  ],

  /** Certificaciones. Refuerzan el perfil de datos, no el de automatizacion. */
  certs: [
    'Google Data Analytics Professional Certificate',
    'Microsoft Azure AI Essentials',
    'IBM SkillsBuild · AI Fundamentals',
    'IBM · Big Data / Hadoop Foundations',
    'Cisco · Data Analytics Essentials',
    'Cisco / Python Institute · Python Essentials I & II',
    'Accenture · SQL Intermedio',
  ],
} as const;
