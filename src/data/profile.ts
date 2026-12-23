export const PROFILE = {
  /** La palabra que recibe el tratamiento de letras recortadas. */
  heroName: 'URIEL',
  fullName: 'Brandon Uriel García Sánchez',
  aliases: ['CatoXP', 'BUGS'],

  /** Posicionamiento principal. Es lo primero que se lee bajo el nombre. */
  headline: 'Ciencia de datos e inteligencia artificial',
  /** Los tres ejes en los que quiero que me lean. */
  roles: ['Inteligencia artificial', 'Machine learning', 'Finanzas'],
  place: 'Ciudad de México',

  bio: [
    'Soy Uriel. Estudio **Ciencias de Datos para Negocios** en la Universidad Nacional Rosario Castellanos (UNRC), en Ciudad de México, y termino en diciembre de 2028. Antes hice la carrera técnica en Programación en el CETIS 3.',
    'Lo que más me gusta es la **inteligencia artificial**: entender cómo funciona por dentro y construir cosas que se puedan probar y explicar. Aprendo haciendo proyectos y cuento también lo que no salió.',
    'Uno de mis proyectos es un **asistente que responde preguntas sobre la ley bancaria mexicana** citando el artículo. Corre completo en mi computadora y, si la ley no trae la respuesta, lo dice en lugar de inventar.',
    'Desde mayo de 2026 soy **becario de desarrollo y automatización en HSBC Global Service Centre México**, en el área de reportería regulatoria: desarrollo programas en Python para procesos internos y preparo reportes mensuales.',
    'Antes trabajé dos años en Maxi con **bases de datos**: mejoré la estructura y las consultas SQL, con 30% menos tiempo de procesamiento, y analicé el historial de ventas para decidir qué reabastecer.',
    'Participé en la competencia de machine learning de **GCI World 2026**, el programa del Matsuo-Iwasawa Lab de la Universidad de Tokio (AUC de 0.774 en el leaderboard público), y soy parte del programa de mentoría **Inroads México**.',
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
