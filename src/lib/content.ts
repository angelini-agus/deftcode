import type {
  Lang,
  SiteMeta,
  NavLink,
  ServiceItem,
  ServicesHomeContent,
  ProjectItem,
  TeamMember,
  ProcessContent,
  StageFanContent,
  PricingContent,
  FaqItem,
  SocialLink,
  PageContent,
  CtaContent,
  HeroContent,
  ManifestoItem,
  ProblemsContent,
  ComparisonContent,
  FeaturedCaseContent,
  ContactFormContent,
  DiagnosticoLandingContent,
} from "./types";

// ==========================================
// SPANISH DICTIONARY (DEFAULT)
// ==========================================

const esSiteMeta: SiteMeta = {
  title: "Software a medida // DEFTCODE®",
  description:
    "Sistemas, CRM y ERP a medida en 3 a 6 semanas y a precio cerrado. Pedí tu diagnóstico gratis y mirá tu prototipo antes de firmar.",
  siteUrl: "https://deftcode.com.ar",
  ogImage: "/og-deftcode.png",
  author: "DEFTCODE®",
  location: "ROSARIO, ARGENTINA // TRABAJAMOS CON PYMES DE TODO EL PAÍS",
  tagline: "Software a gran velocidad.",
  foundedYear: 2026,
};

const esNavLinks: NavLink[] = [
  { label: "INICIO", href: "/" },
  { label: "SERVICIOS", href: "/#servicios" },
  { label: "PROYECTOS", href: "/proyectos/" },
  { label: "NOSOTROS", href: "/nosotros/" },
  { label: "CONTACTO", href: "/contacto/#formulario" },
];

const esPages: Record<string, PageContent> = {
  home: {
    title: "Software a medida // DEFTCODE®",
    description:
      "Sistemas, CRM y ERP a medida en 3 a 6 semanas y a precio cerrado. Pedí tu diagnóstico gratis y mirá tu prototipo antes de firmar.",
    eyebrow: "ROSARIO, ARGENTINA",
    h1: "TU SISTEMA A MEDIDA",
  },
  nosotros: {
    title: "Nosotros // DEFTCODE®",
    description:
      "Conocé a Agustín y Franco, el método de diagnóstico gratis y las garantías por escrito con las que trabajamos.",
    eyebrow: "NOSOTROS",
    h1: "SOMOS LOS QUE ESCRIBEN EL CÓDIGO. Y LOS QUE FIRMAMOS LA FECHA DE ENTREGA.",
    intro:
      "Somos gente de sistemas que entiende de negocios. Primero entendemos cómo trabajás, después te mostramos un prototipo y recién ahí firmás. Entregamos en semanas, no en semestres.",
  },
  proyectos: {
    title: "Proyectos // DEFTCODE®",
    description:
      "Mirá qué ahorró, ordenó y vendió cada sistema que construimos: ERP, CRM, landings y portales en producción.",
    eyebrow: "CASOS REALES",
    h1: "SOFTWARE REAL QUE AHORRA PLATA Y TIEMPO, CON NÚMEROS.",
    intro:
      "Cada caso muestra qué problema tenía el cliente, cuánto tardamos y qué cambió. Los tuyos pueden empezar con un diagnóstico gratis.",
  },
  servicios: {
    title: "Servicios // DEFTCODE®",
    description:
      "Siempre empezamos con un diagnóstico gratis. Después elegís qué construir, con precio cerrado y fecha en el contrato.",
    eyebrow: "SERVICIOS",
    h1: "SISTEMAS A MEDIDA QUE REEMPLAZAN TUS PLANILLAS EN 3 A 6 SEMANAS.",
    intro:
      "Siempre empezamos con un diagnóstico gratis. Después elegís qué construir, con precio cerrado y fecha en el contrato.",
  },
  contacto: {
    title: "Contacto // DEFTCODE®",
    description:
      "Entrevista de 1 hora, informe en 48 h y prototipo gratis. Sin compromiso. Pedilo ahora.",
    eyebrow: "DIAGNÓSTICO GRATIS",
    h1: "DESCUBRÍ CUÁNTO TE CUESTAN HOY TUS PLANILLAS. DIAGNÓSTICO GRATIS EN 48 HORAS.",
    intro:
      "Una entrevista de 1 hora sobre tu negocio y un informe con qué procesos te hacen perder plata y cuánto ahorrarías. El informe es tuyo aunque no trabajemos juntos.",
  },
  diagnostico: {
    title: "Diagnóstico // DEFTCODE®",
    description:
      "Entrevista de 1 hora, informe en 48 h y prototipo gratis. Sin compromiso. Pedilo ahora.",
    eyebrow: "DIAGNÓSTICO GRATIS",
    h1: "DESCUBRÍ CUÁNTO TE CUESTAN HOY TUS PLANILLAS. DIAGNÓSTICO GRATIS EN 48 HORAS.",
    intro:
      "Una entrevista de 1 hora sobre tu negocio y un informe con qué procesos te hacen perder plata y cuánto ahorrarías. El informe es tuyo aunque no trabajemos juntos.",
  },
  privacidad: {
    title: "Privacidad // DEFTCODE®",
    description:
      "Compromiso de privacidad de DEFTCODE®: sin cookies invasivas de terceros, analítica anónima y respeto total por tus datos personales.",
    eyebrow: "LEGAL & COMPLIANCE",
    h1: "PRIVACIDAD TRANSPARENTE.",
  },
};

const esHeroContent: HeroContent = {
  // Macro speed (fast-to-final-result beats fast-first-draft): the h1 sells
  // the dream outcome (out of spreadsheet chaos), the sub sells production
  // speed with a closed price. Short h1 keeps the one-line fit at ~15vw.
  headlineMain: "SALÍ DEL EXCEL.",
  headlineSub: "TU SISTEMA EN PRODUCCIÓN EN 3 A 6 SEMANAS. DESARROLLO A MEDIDA.",
  subtitle:
    "Auditamos tu operación gratis y te mostramos un prototipo funcionando con tus datos antes de que pagues un peso. Así una empresa de Rosario ahorra $2.8M ARS por mes en sueldos.",
  kicker: "EN SEMANAS. PRECIO CERRADO. EL CÓDIGO ES TUYO.",
  badge: "ROSARIO, ARGENTINA // PYMES DE TODO EL PAÍS",
  locationText: "ROSARIO, ARGENTINA // TRABAJAMOS CON PYMES DE TODO EL PAÍS",
  roleText: "ERP A MEDIDA // CRM // AUTOMATIZACIÓN CON IA // LANDINGS QUE CONVIERTEN",
  stats: [
    "-$2.8M ARS/MES AHORRADOS EN AZ",
    "0 QUEJAS POR INASISTENCIA",
    "3 A 6 SEMANAS A PRODUCCIÓN",
    "0 PLAZOS INCUMPLIDOS",
  ],
  ctaLabel: "Pedir mi diagnóstico y prototipo gratis",
  ctaHref: "/contacto/#formulario",
  ctaSecondaryLabel: "Ver caso real (-$2.8M/mes)",
  ctaSecondaryHref: "/proyectos/empresa-limpieza-rosario/",
  microcopy: "Entrevista de 1 h • Informe en 48 h • Prototipo gratis antes de firmar.",
  scrollText: "DESLIZAR • DIAGNÓSTICO GRATIS • PRECIO CERRADO • ",
};

const esMarqueeItems = {
  row1: [
    "DIAGNÓSTICO GRATIS",
    "PROTOTIPO GRATIS",
    "PRECIO CERRADO",
    "FECHA EN CONTRATO",
    "CÓDIGO 100% TUYO",
    "ENTREGAS SEMANALES",
  ],
  row2: [
    "SIN PLANILLAS",
    "SIN WHATSAPP SUELTO",
    "SIN SISTEMAS ENLATADOS",
    "UN SOLO SISTEMA A TU MEDIDA",
    "SOPORTE DESPUÉS DEL LANZAMIENTO",
    "-$2.8M ARS/MES EN SUELDOS",
  ],
};

const esServices: ServiceItem[] = [
  {
    id: "erp-ops",
    slug: "sistemas-gestion-erp",
    index: "01",
    title: "SISTEMAS DE GESTIÓN ERP",
    metaTitle: "Sistemas de gestión ERP",
    description:
      "Sistemas de gestión a medida: operación en campo con GPS y QR, stock, facturación y cuentas corrientes en un solo panel. ERP de nicho sin configuraciones eternas.",
    kicker: "OPERACIÓN → FACTURACIÓN, EN UNA PANTALLA",
    intro:
      "Un ERP es el sistema nervioso de tu empresa: conecta lo que pasa en la calle o el depósito con el stock, la facturación y las cuentas corrientes en un solo lugar, sin planillas sueltas ni datos duplicados.",
    explainer: {
      eyebrow: "// ¿QUÉ ES UN ERP EN LA PRÁCTICA?",
      heading: "UNA SOLA FUENTE DE VERDAD PARA TODA TU OPERACIÓN",
      body: "Un ERP es el sistema nervioso de tu empresa: conecta lo que pasa en la calle o el depósito con el stock, las compras, la facturación y las cuentas corrientes en un solo lugar, sin planillas sueltas ni datos duplicados. En vez de tener turnos en WhatsApp, inventario en Excel y cobranzas por separado, todo se actualiza en tiempo real: cuando se entrega un pedido o se cubre una guardia, el stock, el remito y la cuenta corriente quedan al día solos.",
    },
    pathsHeading: "DOS FORMAS DE IMPLEMENTARLO",
    paths: [
      {
        badge: "OPCIÓN 01 // DESDE CERO",
        title: "ERP A MEDIDA PARA TU CIRCUITO",
        description:
          "Si hoy operás entre Excel, WhatsApp y papeles, armamos un sistema liviano y propio con tus reglas exactas, sin pagar licencias mensuales por usuario.",
        bullets: [
          "100% adaptado a cómo trabaja tu equipo desde el día uno.",
          "Código tuyo, sin alquileres eternos ni funciones que sobran.",
          "Entrega por etapas en semanas, con prototipo funcional antes de firmar.",
        ],
      },
      {
        badge: "OPCIÓN 02 // SOBRE TU ERP ACTUAL",
        title: "ADAPTAMOS Y CONSTRUIMOS ENCIMA DE TU SUSCRIPCIÓN",
        description:
          "¿Ya pagás un ERP por suscripción pero se queda corto para tu operación? No hace falta tirarlo: construimos capas y módulos a medida conectados encima.",
        bullets: [
          "Apps móviles para personal en campo, remitos digitales o portales de clientes.",
          "Integración vía API con tu ERP actual, AFIP/ARCA y WhatsApp.",
          "Resolvés los cuellos de botella reales sin migrar toda tu contabilidad.",
        ],
      },
    ],
    modulesHeading: "QUÉ INCLUYE EL SISTEMA",
    modules: [
      {
        heading: "OPERACIÓN EN CAMPO",
        summary: "Control en tiempo real del personal, turnos e insumos fuera de la oficina.",
        items: [
          "Fichada y asistencia con validación por GPS o QR en locación.",
          "Asignación de turnos, guardias, reemplazos y novedades del día.",
          "Solicitud y remito digital de insumos y herramientas por cliente u obra.",
        ],
      },
      {
        heading: "GESTIÓN ADMINISTRATIVA",
        summary: "Stock, precios, facturación y cobranzas sincronizados sin doble carga.",
        items: [
          "Control de stock con alertas de reposición y listas de precios dinámicas.",
          "Facturación y presupuestos con exportación rápida a PDF y conexión AFIP/ARCA.",
          "Cuentas corrientes: quién te debe, a quién le debés y vencimientos claros.",
        ],
      },
      {
        heading: "COMPRAS, PROVEEDORES Y TABLEROS",
        summary: "Abastecimiento ordenado, costos claros y números reales para decidir.",
        items: [
          "Órdenes de compra, recepción de mercadería y cuentas a pagar por proveedor.",
          "Seguimiento de órdenes de trabajo o producción y consumo real de insumos.",
          "Tableros gerenciales en vivo: márgenes por cliente u obra, caja y deuda vencida.",
        ],
      },
      {
        // Security is the differentiator vs. unsupervised home-built AI
        // tools (§why-deftcode matrix): state it as a module, not a footnote.
        heading: "SEGURIDAD Y TRAZABILIDAD",
        summary: "Cada usuario ve solo lo suyo y cada movimiento queda registrado.",
        items: [
          "Permisos por rol: cada empleado ve y edita solo lo que le corresponde.",
          "Historial inmutable de quién creó, editó o borró cada dato.",
          "Respaldos automáticos y cumplimiento de privacidad de datos.",
        ],
      },
    ],
    clients:
      "Empresas con operación diaria activa que ya superaron el límite de Excel y WhatsApp, o que pagan un ERP estándar que no acompaña sus procesos.",
    clientSectors: [
      "Salud y clínicas",
      "Estudios jurídicos y contables",
      "Limpieza y mantenimiento",
      "Constructoras y obras",
      "Ferreterías y corralones",
      "Distribuidores y mayoristas",
      "Comercios y concesionarias",
      "Logística y flotas",
      "Talleres y metalúrgicas",
      "Fábricas y manufactura",
      "Seguridad privada",
      "Agro e insumos",
      "Gastronomía y catering",
      "Instaladores técnicos",
      "Servicios B2B",
    ],
    value: [
      "Menos horas administrativas quemadas: dejás de pagar sueldos para copiar datos a mano entre WhatsApp, Excel y el facturador.",
      "Frenás las fugas invisibles: dejás de perder plata por remitos sin facturar, stock que desaparece, horas mal liquidadas o cobranzas vencidas que nadie reclama.",
      "Cero alquiler eterno en dólares por usuario: si es propio, pagás una vez y es tuyo; si construimos encima de tu ERP actual, resolvés el cuello de botella sin pagar una migración millonaria.",
      "Sabés exactamente qué cliente, obra o producto te deja margen real y cuál te está haciendo perder plata antes de fin de mes.",
    ],
    tags: [
      "OPERACIÓN EN CAMPO",
      "STOCK",
      "COMPRAS Y PROVEEDORES",
      "FACTURACIÓN",
      "REMITOS",
      "CUENTAS CORRIENTES",
      "PRODUCCIÓN",
      "RR.HH.",
      "TABLEROS",
      "TRAZABILIDAD",
    ],
  },
  {
    id: "ventas-citas",
    slug: "sistemas-gestion-ventas",
    index: "02",
    title: "SISTEMAS DE GESTIÓN DE VENTAS",
    metaTitle: "Sistemas de gestión de ventas",
    description:
      "Turnos, agendas, cotizadores y portales B2B: la cadena comercial completa, de la primera consulta al pedido directo, sin trabajo manual de por medio.",
    kicker: "AGENDA Y COTIZACIÓN SIN BACHES",
    intro:
      "Un sistema de gestión comercial ordena todo lo que pasa desde que un cliente consulta hasta que paga: leads, seguimiento, turnos, presupuestos y pedidos recurrentes en un solo lugar.",
    explainer: {
      eyebrow: "// ¿QUÉ RESUELVE UN SISTEMA DE VENTAS?",
      heading: "DE LA PRIMERA CONSULTA AL COBRO, SIN FUGAS",
      body: "Un sistema de gestión comercial ordena todo lo que pasa desde que un cliente consulta hasta que paga: leads, seguimiento, turnos, presupuestos y pedidos recurrentes en un solo lugar. En vez de perder consultas en WhatsApp o tardar días en armar un presupuesto en Excel, tu equipo responde al toque, cotiza sin errores y cierra más ventas sin sumar vendedores.",
    },
    pathsHeading: "DOS FORMAS DE IMPLEMENTARLO",
    paths: [
      {
        badge: "OPCIÓN 01 // DESDE CERO",
        title: "CRM Y GESTIÓN COMERCIAL A MEDIDA",
        description:
          "Si hoy llevás clientes, turnos y presupuestos entre planillas y chats sueltos, armamos tu sistema comercial con tus reglas exactas y sin licencias mensuales por vendedor.",
        bullets: [
          "Embudo, agenda, cotizador o portal B2B armado exactamente a tu proceso de venta.",
          "Código tuyo, sin alquileres eternos en dólares por cada usuario nuevo.",
          "Entrega en semanas, con prototipo funcional antes de firmar.",
        ],
      },
      {
        badge: "OPCIÓN 02 // SOBRE TU CRM ACTUAL",
        title: "CONECTAMOS Y POTENCIAMOS TU CRM ACTUAL",
        description:
          "¿Ya pagás un CRM por suscripción pero se queda corto para cotizar, agendar o recibir pedidos? Construimos módulos a medida conectados encima vía API.",
        bullets: [
          "Cotizadores con fórmulas, márgenes y PDF formal conectados a tus oportunidades.",
          "Portales privados para clientes recurrentes o agendas con recordatorios por WhatsApp.",
          "Destrabás el cierre comercial sin migrar tu base histórica de clientes.",
        ],
      },
    ],
    modulesHeading: "QUÉ INCLUYE EL SISTEMA",
    modules: [
      {
        heading: "EMBUDO Y SEGUIMIENTO (CRM)",
        summary: "Cada consulta con responsable, estado y próximo paso sin que se enfríe.",
        items: [
          "Captura automática de consultas desde web, formularios y WhatsApp en un solo panel.",
          "Etapas de venta claras con alertas de seguimiento para que ningún presupuesto quede colgado.",
          "Historial completo por cliente: notas, archivos, presupuestos y conversaciones.",
        ],
      },
      {
        heading: "TURNOS Y AGENDAS",
        summary: "Calendario sin huecos, recordatorios automáticos y ficha digital ordenada.",
        items: [
          "Calendario semanal y mensual con asignación por profesional, equipo o sala.",
          "Ficha digital del cliente o paciente con historial, evoluciones y documentos.",
          "Recordatorios y confirmaciones automáticas por WhatsApp o email para reducir ausencias.",
        ],
      },
      {
        heading: "COTIZADORES Y PORTAL B2B",
        summary: "Presupuestos precisos en minutos y clientes recurrentes cargando pedidos solos.",
        items: [
          "Cotizador con medidas, materiales, listas de precios, costos y márgenes controlados.",
          "Propuestas formales en PDF listas para enviar con un clic.",
          "Portal privado para clientes frecuentes: su catálogo, su precio y pedidos directos.",
        ],
      },
      {
        heading: "COBRANZAS, COMISIONES Y MÉTRICAS",
        summary: "Números claros de conversión, vendedores y caja comercial en vivo.",
        items: [
          "Cobros, señas o liquidación automática por sesión, vendedor o profesional.",
          "Tablero de tasa de cierre, origen de consultas y tiempo promedio de respuesta.",
          "Permisos por rol para que cada vendedor vea su cartera y dirección vea el total.",
        ],
      },
    ],
    clients:
      "Equipos comerciales, clínicas y empresas de servicios que pierden consultas en WhatsApp, tardan en cotizar o necesitan ordenar turnos y pedidos recurrentes.",
    clientSectors: [
      "Clínicas y consultorios",
      "Veterinarias y estéticas",
      "Concesionarias y automotores",
      "Inmobiliarias",
      "Estudios jurídicos y contables",
      "Distribuidores y mayoristas",
      "Imprentas y gráficas",
      "Carpinterías y aberturas",
      "Proveedores industriales",
      "Corralones y ferreterías",
      "Agencias y consultoras",
      "Academias e institutos",
      "Equipos comerciales B2B",
      "Comercios con venta asistida",
      "Empresas de servicios",
    ],
    value: [
      "Dejás de perder ventas por consultas que nadie respondió a tiempo o presupuestos olvidados en WhatsApp.",
      "Cotizás en minutos y sin errores de margen: tu equipo atiende el doble de clientes sin sumar sueldos.",
      "Bajás el ausentismo y los turnos vacíos con confirmaciones y recordatorios automáticos.",
      "Cero alquiler eterno en dólares por cada vendedor nuevo: si es propio, es tuyo; si construimos encima de tu CRM actual, resolvés el cuello de botella sin migrar todo.",
    ],
    tags: [
      "CRM",
      "EMBUDO DE VENTAS",
      "TURNOS",
      "AGENDAS",
      "COTIZADORES",
      "PORTAL B2B",
      "WHATSAPP",
      "COMISIONES",
      "SEGUIMIENTO",
      "MÉTRICAS",
    ],
  },
  {
    id: "landing-velocidad",
    slug: "landing-pages",
    index: "03",
    title: "LANDING PAGES",
    metaTitle: "Landings",
    description:
      "Landings que cargan rápido, con SEO técnico y código propio.",
    kicker: "TU PRIMER PUNTO DE VENTA DIGITAL",
    intro:
      "Una landing page profesional no es un folleto lindo: es tu vendedor digital 24/7 que carga al instante, posiciona en Google y convierte visitas en consultas reales.",
    explainer: {
      eyebrow: "// ¿POR QUÉ UNA LANDING A MEDIDA?",
      heading: "TU VENDEDOR DIGITAL 24/7, SIN PLANTILLAS LENTAS",
      body: "Una landing page profesional no es un folleto lindo: es tu vendedor digital 24/7. Diseñamos y programamos sitios que cargan al instante, posicionan en Google desde el código y convierten visitas de anuncios o búsquedas orgánicas en consultas reales por formulario o WhatsApp, sin depender de plantillas pesadas ni suscripciones mensuales.",
    },
    pathsHeading: "DOS FORMAS DE IMPLEMENTARLO",
    paths: [
      {
        badge: "OPCIÓN 01 // CONVERSIÓN DIRECTA",
        title: "LANDING DE CONVERSIÓN PARA CAMPAÑAS",
        description:
          "Pensada para tráfico de Google Ads, Meta Ads o un servicio puntual: mensaje directo, carga en milisegundos y un único objetivo, que el cliente consulte.",
        bullets: [
          "Estructura enfocada en conversión: propuesta clara, prueba social y formulario sin fricción.",
          "Carga instantánea en celular para no desperdiciar clics pagos.",
          "Medición lista para saber exactamente qué anuncio trae consultas reales.",
        ],
      },
      {
        badge: "OPCIÓN 02 // SITIO COMPLETO",
        title: "SITIO CORPORATIVO CON SEO TÉCNICO",
        description:
          "Para empresas que necesitan presencia digital sólida y escalable: páginas por servicio, casos de éxito reales y arquitectura preparada para rankear en Google.",
        bullets: [
          "Páginas dedicadas por servicio, rubro o ciudad para captar búsqueda orgánica.",
          "Versión bilingüe (ES/EN) si atendés clientes de afuera.",
          "Código 100% tuyo, sin alquileres mensuales en Wix, Webflow ni WordPress lento.",
        ],
      },
    ],
    modulesHeading: "QUÉ INCLUYE EL SISTEMA",
    modules: [
      {
        heading: "VELOCIDAD Y RENDIMIENTO",
        summary: "Carga instantánea en celular y escritorio para no perder visitas antes de empezar.",
        items: [
          "Arquitectura estática moderna: abre sin bloqueos ni spinners eternos.",
          "Imágenes optimizadas, tipografías precargadas y puntaje alto en Core Web Vitals.",
          "Diseño a medida pensado para diferenciarte de las plantillas genéricas del rubro.",
        ],
      },
      {
        heading: "SEO TÉCNICO DESDE EL CÓDIGO",
        summary: "Base técnica limpia para que Google entienda qué vendés y te posicione mejor.",
        items: [
          "Jerarquía semántica real (H1, H2, meta tags, canonicals y sitemap automático).",
          "Datos estructurados (Schema.org) y etiquetas Open Graph para compartir en redes y WhatsApp.",
          "Diseño mobile-first que cumple con todos los estándares de indexación.",
        ],
      },
      {
        heading: "COPY Y CONVERSIÓN",
        summary: "Mensaje claro orientado a negocio para transformar visitas en consultas concretas.",
        items: [
          "Estructura pensada para responder objeciones reales y mostrar resultados concretos.",
          "Llamados a la acción claros hacia formulario corto, agenda o WhatsApp directo.",
          "Sin ruido ni relleno: cada sección empuja al visitante a dar el siguiente paso.",
        ],
      },
      {
        heading: "MEDICIÓN E INTEGRACIONES",
        summary: "Cada consulta llega donde la atendés y sabés exactamente de dónde vino.",
        items: [
          "Formularios conectados a tu email, WhatsApp o CRM sin intermediarios.",
          "Eventos y analítica configurados para medir clics, envíos y campañas.",
          "Dominio, hosting y código 100% bajo tu control, sin ataduras.",
        ],
      },
    ],
    clients:
      "Pymes, estudios y empresas de servicios que invierten en anuncios o quieren captar clientes por Google con una web rápida y propia.",
    clientSectors: [
      "Pymes y empresas B2B",
      "Estudios jurídicos y contables",
      "Clínicas y centros médicos",
      "Constructoras y arquitectos",
      "Concesionarias y automotores",
      "Inmobiliarias y desarrolladoras",
      "Empresas de servicios",
      "Industrias y proveedores",
      "Logística y transporte",
      "Agencias y consultoras",
      "Escuelas y academias",
      "Gastronomía y eventos",
      "Profesionales independientes",
      "Emprendimientos en crecimiento",
      "Empresas exportadoras",
    ],
    value: [
      "Bajás tu costo por consulta en Google Ads y Meta Ads: una página rápida y clara convierte más con el mismo presupuesto.",
      "Captás consultas orgánicas en Google sin pagar por cada clic gracias a una base de SEO técnico real.",
      "Dejás de pagar alquileres mensuales en dólares a Wix, Webflow o plataformas cerradas: el código es 100% tuyo.",
      "Dejás de perder clientes en celular por sitios lentos que tardan 5 segundos en abrir y regalan visitas a tu competencia.",
    ],
    tags: [
      "CARGA RÁPIDA",
      "SEO TÉCNICO",
      "GOOGLE ADS",
      "META ADS",
      "CONVERSIÓN",
      "MOBILE FIRST",
      "ANALYTICS",
      "WHATSAPP",
      "MULTI-IDIOMA",
      "CÓDIGO PROPIO",
    ],
  },
  {
    id: "automatizacion-ia",
    slug: "automatizacion-ia",
    index: "04",
    title: "AUTOMATIZACIÓN CON IA",
    metaTitle: "Automatización con IA",
    description:
      "Integraciones a medida y automatizaciones con IA: que tu eCommerce, el ERP, el CRM y WhatsApp hablen entre sí, solos.",
    kicker: "SISTEMAS QUE HABLAN ENTRE SÍ",
    intro:
      "Hoy tu empresa ya usa buenas herramientas, pero tu equipo pierde horas haciendo de puente humano entre ellas. Las conectamos y la IA absorbe lo repetitivo.",
    explainer: {
      eyebrow: "// ¿QUÉ AUTOMATIZAMOS EN LA PRÁCTICA?",
      heading: "TUS SISTEMAS TRABAJANDO SOLOS, SIN PUENTES HUMANOS",
      body: "Hoy tu empresa ya usa buenas herramientas (eCommerce, ERP, CRM, Excel, WhatsApp, facturador), pero tu equipo pierde horas todos los días haciendo de puente humano entre ellas. Conectamos tus sistemas por API y sumamos inteligencia artificial controlada sobre tus datos reales para que el trabajo repetitivo corra solo, 24/7 y sin errores de carga.",
    },
    pathsHeading: "DOS FORMAS DE IMPLEMENTARLO",
    paths: [
      {
        badge: "OPCIÓN 01 // INTEGRACIONES",
        title: "CONECTAMOS TUS HERRAMIENTAS ACTUALES",
        description:
          "Unimos vía API lo que ya pagás (tienda online, ERP, CRM, AFIP/ARCA, WhatsApp o planillas) para que los datos fluyan solos sin pasar nada a mano.",
        bullets: [
          "Sincronización automática de stock, precios, pedidos y facturación.",
          "Eliminás la doble carga y los errores de tipeo entre áreas.",
          "Aprovechás los sistemas que ya tenés sin migraciones ni licencias nuevas.",
        ],
      },
      {
        badge: "OPCIÓN 02 // IA APLICADA",
        title: "AGENTES Y FLUJOS CON IA CONTROLADA",
        description:
          "Automatizamos atención inicial, lectura de documentos y reportes diarios usando IA entrenada con reglas estrictas sobre tus datos reales.",
        bullets: [
          "Clasificación de consultas, respuestas 24/7 por WhatsApp y derivación inteligente.",
          "Lectura automática de facturas, remitos, presupuestos y PDFs directo a tu sistema.",
          "Guardrails y fuentes verificadas: nunca inventa precios ni expone datos sensibles.",
        ],
      },
    ],
    modulesHeading: "QUÉ INCLUYE EL SISTEMA",
    modules: [
      {
        heading: "INTEGRACIONES POR API",
        summary: "Tus herramientas actuales hablando entre sí en tiempo real sin pasos manuales.",
        items: [
          "Sincronización de stock y precios entre tienda online, depósito y ERP.",
          "Facturación electrónica automática con AFIP/ARCA al confirmar pedidos o pagos.",
          "Conexión directa entre formularios, CRM, planillas y sistemas internos.",
        ],
      },
      {
        heading: "WHATSAPP Y ATENCIÓN AUTOMÁTICA",
        summary: "Respuestas instantáneas, seguimiento de pedidos y recordatorios sin saturar al equipo.",
        items: [
          "WhatsApp Business conectado para avisos de estado de pedido, envíos y cobranzas.",
          "Calificación automática de consultas entrantes y derivación al vendedor correcto.",
          "Respuestas 24/7 a preguntas frecuentes usando tu catálogo y reglas reales.",
        ],
      },
      {
        heading: "DOCUMENTOS Y PROCESOS CON IA",
        summary: "Menos carga manual de papeles, PDFs y resúmenes operativos todos los días.",
        items: [
          "Extracción automática de datos de facturas, remitos, órdenes de compra y comprobantes.",
          "Clasificación de emails, reclamos o tickets por prioridad y área.",
          "Resúmenes diarios por WhatsApp o mail con ventas, alertas y pendientes clave.",
        ],
      },
      {
        heading: "CONTROL, GUARDRAILS Y ALERTAS",
        summary: "Automatización auditable y segura: siempre sabés qué hizo el sistema y por qué.",
        items: [
          "IA con guardrails y fuentes verificadas: trabaja sobre tus datos sin inventar ni filtrar información.",
          "Registro completo (logs) de cada ejecución, envío y sincronización.",
          "Alertas inmediatas y escalado a una persona cuando un caso sale de las reglas.",
        ],
      },
    ],
    clients:
      "Comercios y pymes que ya tienen herramientas funcionando pero queman horas copiando datos entre sistemas o respondiendo siempre lo mismo.",
    clientSectors: [
      "Comercios con eCommerce",
      "Distribuidores y mayoristas",
      "Estudios contables y jurídicos",
      "Clínicas y laboratorios",
      "Concesionarias y automotores",
      "Inmobiliarias",
      "Empresas de logística",
      "Constructoras y corralones",
      "Industrias y fábricas",
      "Empresas de limpieza y servicios",
      "Agencias y consultoras",
      "Equipos de soporte y ventas",
      "Administraciones de consorcios",
      "Importadores",
      "Pymes con alto volumen de consultas",
    ],
    value: [
      "Eliminás horas de carga manual todos los días: tu equipo deja de copiar pedidos, facturas y stock de un sistema a otro.",
      "Respondés consultas en segundos incluso fuera de horario: dejás de regalar clientes a la competencia por tardar en contestar.",
      "Cero errores costosos de tipeo: se terminan los precios desactualizados en la tienda, las facturas duplicadas y los pedidos perdidos.",
      "Sacás el jugo al software que ya pagás con un proyecto puntual, sin levantar un sistema nuevo ni pagar migraciones.",
    ],
    tags: [
      "INTEGRACIONES API",
      "WHATSAPP BUSINESS",
      "AFIP / ARCA",
      "ECOMMERCE + ERP",
      "IA APLICADA",
      "AGENTES IA",
      "LECTURA DE PDF",
      "ALERTAS",
      "GUARDRAILS",
      "SIN DOBLE CARGA",
    ],
  },
];

const esProjects: ProjectItem[] = [
  {
    id: "empresa-limpieza",
    imageKey: "empresa-limpieza",
    slug: "empresa-limpieza-rosario",
    title: "DE PLANILLAS A UN SISTEMA QUE AHORRA $2.8M ARS POR MES",
    metaTitle: "Sistema de gestión para limpieza",
    client: "SERVICETRACK // AZ SERVICIOS DE LIMPIEZA",
    plazo: "[COMPLETAR: semanas]",
    location: "Rosario, Santa Fe",
    category: "SISTEMA DE GESTIÓN (ERP)",
    year: "2026",
    description:
      "Asistencia por geolocalización y QR en más de 30 edificios, cálculo automático de sueldos según CCT, control de stock y supervisión en mapa en vivo.",
    metrics: ["-$2.8M ARS/MES EN SUELDOS", "0 QUEJAS POR INASISTENCIA", "30+ EDIFICIOS EN VIVO", "100% TRAZABLE"],
    tags: ["NODE.JS", "TYPESCRIPT", "POSTGRESQL", "QR SCANNER", "GEOLOCALIZACIÓN GPS"],
    fullOverview:
      "Sistema de gestión operativa que reemplazó el control manual en papel y planillas para cuadrillas en más de 30 ubicaciones simultáneas.",
    challengeTitle: "El control manual llegó a su límite",
    challenge:
      "El control de una empresa con más de 30 edificios pasaba por planillas de Excel y mensajes de WhatsApp, provocando 4 a 6 quejas mensuales de clientes por inasistencias imposibles de verificar y días enteros de trabajo administrativo cruzando datos a mano al cierre de mes.",
    contrastRows: [
      {
        before: "Asistencia en planillas de Excel compartidas por WhatsApp",
        after: "Entrada y salida con GPS y código QR validado desde el teléfono",
      },
      {
        before: "Cierre de mes cruzando datos a mano durante varios días",
        after: "Sueldos e impuestos calculados automáticamente en minutos",
      },
      {
        before: "Sin visibilidad de quién estaba en cada edificio",
        after: "Mapa en vivo con alertas automáticas de inasistencia",
      },
    ],
    solutionTitle: "Registro de asistencia y sueldos calculados al momento.",
    solution:
      "Plataforma web donde el personal registra entrada y salida validada por código QR y GPS en su celular, liquidando sueldos en minutos y alertando inasistencias en un mapa en tiempo real.",
    solutionFeatures: [
      {
        title: "Asistencia por geolocalización y QR",
        description:
          "El personal registra entrada y salida desde su teléfono, verificado por GPS y código QR único en cada edificio. Sin papel, sin planillas, sin posibilidad de falsear ubicación.",
      },
      {
        title: "Cálculo automático de sueldos e impuestos",
        description:
          "Las horas trabajadas, horas extra, ausencias y llegadas tarde se calculan automáticamente según el convenio colectivo (CCT). La liquidación mensual que antes llevaba días ahora tarda minutos.",
      },
      {
        title: "Gestión de stock por edificio",
        description:
          "Cada edificio tiene su propio inventario de insumos dentro del sistema. Los supervisores registran consumo desde el celular y el sistema alerta cuando el stock cae por debajo del mínimo.",
      },
      {
        title: "Panel de supervisión en tiempo real",
        description:
          "Los supervisores visualizan en un mapa interactivo qué empleados están activos, en qué edificio y su jornada en curso, con alertas tempranas de inasistencia.",
      },
    ],
    resultsTitle: "Impacto operativo medible",
    resultsMetrics: [
      {
        value: "-$2.8M",
        unit: "ARS/mes",
        label: "ahorrados en sueldo y cargas sociales al eliminar tareas redundantes",
      },
      {
        value: "0",
        unit: "quejas",
        label: "por inasistencias por mes (antes eran 4-6 mensuales sin posibilidad de verificar)",
      },
      {
        value: "1",
        unit: "supervisor",
        label: "gestiona hoy lo que antes requería 3 personas, con control en tiempo real",
      },
      {
        value: "30+",
        unit: "edificios",
        label: "usando el sistema activamente en producción hoy",
      },
    ],
  },
  {
    id: "gestion-legal",
    imageKey: "gestion-legal",
    slug: "gestion-legal-estudio",
    title: "DOS PAÍSES, UN SOLO SISTEMA, CERO PLAZOS VENCIDOS",
    metaTitle: "Sistema de gestión legal",
    client: "LEGALDESK // ESTUDIO JURÍDICO INTERNACIONAL",
    plazo: "[COMPLETAR: semanas]",
    location: "Argentina y Paraguay",
    category: "SISTEMA DE GESTIÓN (ERP)",
    year: "2026",
    description:
      "Plataforma para administrar expedientes judiciales y extrajudiciales en dos países, agenda de vencimientos, control financiero y biblioteca jurídica con IA.",
    metrics: ["2 JURISDICCIONES EN VIVO", "-60% TIEMPO DE BÚSQUEDA", "CERO PLAZOS VENCIDOS"],
    tags: ["NEXT.JS", "REACT", "TYPESCRIPT", "POSTGRESQL", "PRISMA", "IA INTEGRADA"],
    fullOverview:
      "Sistema integral en la nube diseñado para firmas jurídicas que gestionan causas y clientes corporativos transfronterizos.",
    challengeTitle: "Operar en dos países sin depender de un software genérico",
    challenge:
      "Expedientes físicos dispersos entre dos países con marcos normativos distintos, seguimiento de plazos procesales en libretas personales y horas invertidas buscando jurisprudencia en boletines oficiales sin garantías de vigencia.",
    contrastRows: [
      {
        before: "Un software estándar que forzaba las dos jurisdicciones a un molde único",
        after: "Expedientes y obligaciones modelados según el proceso de cada país",
      },
      {
        before: "Normas guardadas que quedaban desactualizadas sin que nadie lo detecte",
        after: "Verificación automática contra Infoleg y CSJ-IIJ con alertas de IA",
      },
      {
        before: "Clientes, expedientes y contabilidad en herramientas separadas",
        after: "Una sola plataforma en la nube con toda la operación del estudio",
      },
    ],
    solutionTitle: "Expedientes, plazos y normas vigentes en un solo lugar.",
    solution:
      "Base unificada en la nube con alertas automáticas de caducidad procesal, liquidación de honorarios multimoneda y motor de IA con verificación estricta de fuentes oficiales.",
    solutionFeatures: [
      {
        title: "Gestión integral de clientes",
        description:
          "Ficha completa por cliente con datos personales, carátulas, contactos y el historial consolidado de causas judiciales y extrajudiciales asociadas.",
      },
      {
        title: "Expedientes judiciales y extrajudiciales",
        description:
          "Seguimiento de movimientos, juzgado, estado procesal, escritos adjuntos y notas de trabajo confidenciales con permisos diferenciados.",
      },
      {
        title: "Biblioteca jurídica con verificación por IA",
        description:
          "El sistema verifica automáticamente si la versión de una norma sigue vigente contra fuentes oficiales (Infoleg en Argentina y CSJ-IIJ en Paraguay), alertando derogaciones.",
      },
      {
        title: "Agenda, finanzas y obligaciones fiscales",
        description:
          "Calendario de audiencias con recordatorios perentorios, registro de honorarios y señas, y control de obligaciones tributarias en ambas monedas.",
      },
    ],
    resultsTitle: "Capacidades operativas en producción",
    resultsMetrics: [
      {
        value: "2",
        unit: "jurisdicciones",
        label: "Argentina y Paraguay administradas bajo una misma plataforma sin fricción legal",
      },
      {
        value: "IA",
        unit: "asistente",
        label: "comparador inteligente entre texto derogado y vigente de cada norma",
      },
      {
        value: "2",
        unit: "fuentes oficiales",
        label: "auditoría en tiempo real conectada a Infoleg y CSJ-IIJ",
      },
      {
        value: "100%",
        unit: "trazabilidad",
        label: "control financiero de honorarios, señas y cobros por expediente",
      },
    ],
  },
  {
    id: "sistema-pediatrico",
    imageKey: "sistema-pediatrico",
    slug: "sistema-clinica-pediatrica",
    title: "HISTORIA CLÍNICA Y TURNOS SIN PAPELES, CONFORME A LA LEY 26.529",
    metaTitle: "Sistema para clínica pediátrica",
    client: "PEDIATRICCARE // CLÍNICA PEDIÁTRICA",
    plazo: "[COMPLETAR: semanas]",
    location: "Pueblo Esther, Santa Fe",
    category: "SALUD & ERP",
    year: "2025",
    description:
      "Historia clínica electrónica conforme a la Ley 26.529, agenda de turnos inteligente, panel clínico en tiempo real y emisión digital de recetas médicas en PDF.",
    metrics: ["+85% VELOCIDAD DE CONSULTA", "0 ANTECEDENTES EXTRAVIADOS"],
    tags: ["NEXT.JS", "NESTJS", "POSTGRESQL", "PRISMA", "TAILWIND CSS", "PDF GENERATION"],
    fullOverview:
      "Digitalización integral del flujo ambulatorio médico, conectando recepción, consultorios y pacientes en un entorno seguro y confidencial.",
    challengeTitle: "Historia clínica, turnos y privacidad médica no admiten parches",
    challenge:
      "Fichas pediátricas físicas propensas a deterioro o extravío, demoras excesivas para localizar antecedentes al momento de la consulta y retrasos en sala de espera por turnos duplicados.",
    contrastRows: [
      {
        before: "Fichas físicas en papel y registros clínicos sin trazabilidad legal",
        after: "Baja lógica obligatoria y auditoría inmutable conforme a la Ley 26.529",
      },
      {
        before: "Turnos asignados exclusivamente por llamada telefónica en horario administrativo",
        after: "Solicitud directa de las familias desde el portal; la clínica confirma en el panel.",
      },
      {
        before: "Dirección física y datos sensibles expuestos públicamente",
        after: "Ubicación y datos clínicos accesibles únicamente con cuenta validada",
      },
    ],
    solutionTitle: "ERP clínico modular con API dedicada y portal de familias",
    solution:
      "Plataforma clínica con búsqueda rápida de pacientes, curvas de crecimiento automáticas y órdenes firmadas digitalmente.",
    solutionFeatures: [
      {
        title: "Cumplimiento normativo Ley 26.529",
        description:
          "Cada registro clínico posee auditoría inmutable: nada se borra físicamente y toda modificación queda firmada con fecha, hora y matrícula del profesional.",
      },
      {
        title: "Agenda de turnos sin fricción telefónica",
        description:
          "Las familias consultan disponibilidad real y solicitan citas desde el portal; la clínica aprueba en el panel y actualiza la agenda al momento.",
      },
      {
        title: "Superficies diferenciadas por rol",
        description:
          "Tres portales conectados a la misma API: panel médico de consultorio, módulo administrativo de recepción y portal web para familias.",
      },
      {
        title: "Emisión de recetas y órdenes en PDF",
        description:
          "Generación automática de recetas digitales con membrete oficial, firma y matrícula para envío directo por email o WhatsApp.",
      },
    ],
    resultsTitle: "Estándar clínico entregado",
    resultsMetrics: [
      {
        value: "3",
        unit: "superficies",
        label: "panel médico, portal de pacientes y gestión de secretaría sobre una API unificada",
      },
      {
        value: "5",
        unit: "roles",
        label: "control de acceso granular para resguardo de secreto médico y confidencialidad",
      },
      {
        value: "26.529",
        unit: "Ley",
        label: "trazabilidad estricta y auditoría continua en el modelo de base de datos",
      },
      {
        value: "100%",
        unit: "digital",
        label: "recetas y órdenes ambulatorias emitidas directamente en PDF",
      },
    ],
  },
  {
    id: "crm-concesionaria",
    imageKey: "crm-concesionaria",
    slug: "crm-concesionaria-rosario",
    title: "CUATRO CANALES DE CONSULTAS EN UN SOLO CRM",
    metaTitle: "CRM para concesionaria",
    client: "AUTOLEADS // CONCESIONARIA OFICIAL",
    plazo: "[COMPLETAR: semanas]",
    location: "Rosario, Santa Fe",
    category: "VENTAS (CRM)",
    year: "2025",
    description:
      "Centralización de leads de WhatsApp, Instagram, Facebook y Mercado Libre en una sola base unificada con asignación por asesor y métricas de conversión.",
    metrics: ["4 CANALES CENTRALIZADOS", "+40% TASA DE CONTACTO", "CERO LEADS OLVIDADOS"],
    tags: ["REACT", "VITE", "PRIMEREACT", ".NET 9", "DAPPER", "POSTGRESQL", "DOCKER"],
    fullOverview:
      "Plataforma comercial desarrollada para concesionarias automotrices que procesan cientos de consultas digitales semanales.",
    challengeTitle: "Una planilla de Excel no escala con múltiples canales y asesores",
    challenge:
      "Múltiples vendedores cargando consultas en planillas de Excel desincronizadas, prospectos de redes sociales que quedaban sin contactar durante días y nula visibilidad de la efectividad comercial por canal publicitario.",
    contrastRows: [
      {
        before: "Consultas anotadas a mano en hojas de cálculo compartidas",
        after: "Base unificada con canal de origen, fecha, asesor y vehículo de interés",
      },
      {
        before: "Seguimiento comercial dependiente de la memoria individual",
        after: "Asignación automática y trazabilidad de cada interacción de venta",
      },
      {
        before: "Búsquedas lentas filtrando filas manualmente",
        after: "Filtros por modelo, estado de compra y número de teléfono.",
      },
    ],
    solutionTitle: "CRM con los 4 canales en una base y un responsable por consulta.",
    solution:
      "CRM a medida con webhooks y APIs, filtros por marca/modelo, asignación por turnos y métricas exportables.",
    solutionFeatures: [
      {
        title: "Centralización de canales digitales",
        description:
          "Captura automática de leads desde WhatsApp, campañas de Meta (Instagram/Facebook) y formularios de Mercado Libre en una cola única.",
      },
      {
        title: "Filtros rápidos por modelo y cliente",
        description:
          "Buscador indexado por modelo de vehículo, nombre de prospecto o teléfono para atención telefónica inmediata.",
      },
      {
        title: "Asignación responsable por asesor",
        description:
          "Distribución equitativa de consultas para evitar disputas comerciales y asegurar contacto en menos de 15 minutos.",
      },
      {
        title: "Cotización de usado y financiación",
        description:
          "Campos estructurados de negocio para registrar cotización de permuta y cálculo de cuotas en la misma ficha.",
      },
    ],
    resultsTitle: "Métricas comerciales alcanzadas",
    resultsMetrics: [
      {
        value: "4",
        unit: "canales",
        label: "WhatsApp, Instagram, Facebook y Mercado Libre integrados en una base única",
      },
      {
        value: "+40%",
        unit: "tasa de contacto",
        label: "incremento en velocidad de primera respuesta frente a competidores",
      },
      {
        value: "1",
        unit: "asesor por lead",
        label: "responsable asignado con trazabilidad de llamadas y estado de negociación",
      },
      {
        value: "0",
        unit: "leads perdidos",
        label: "eliminación total de consultas olvidadas en chats personales",
      },
    ],
  },
  {
    id: "landing-limpieza",
    imageKey: "landing-limpieza",
    slug: "landing-empresa-limpieza",
    title: "UNA WEB QUE TRAE CONSULTAS CALIFICADAS",
    metaTitle: "Landing para empresa de limpieza",
    client: "SITIO DE AZ SERVICIOS",
    plazo: "1 a 2 semanas",
    location: "Rosario, Santa Fe",
    liveUrl: {
      href: "https://azserviciosdelimpieza.com",
      label: "azserviciosdelimpieza.com",
    },
    category: "LANDING & WEB",
    year: "2026",
    description:
      "Sitio con personal asegurado y supervisión GPS, formulario de consultas y acceso al ERP.",
    metrics: ["+120% LEADS CALIFICADOS", "CARGA EN MENOS DE 0.6 S"],
    tags: ["ASTRO 7", "TYPESCRIPT", "TAILWIND CSS V4", "VERCEL EDGE", "SEO ESTRUCTURADO"],
    fullOverview:
      "Sitio rápido con un cotizador que filtra consultas y las manda al CRM.",
    challengeTitle: "Un sistema ordenado, pero una web que no lo mostraba.",
    challenge:
      "La empresa contaba con un ERP moderno para gestionar edificios, pero su sitio web anterior no transmitía la formalidad del personal ni la tecnología satelital que la diferenciaba de la competencia informal.",
    contrastRows: [
      {
        before: "Operación profesional sin presencia web que reflejara su solidez",
        after: "Sitio institucional claro: qué hacen y por qué elegirlos.",
      },
      {
        before: "Consultas entrantes desordenadas sin datos del edificio o frecuencia",
        after: "Cotizador interactivo de 4 pasos que entrega prospectos calificados",
      },
      {
        before: "Acceso de empleados y sitio público en dominios separados",
        after: "Dominio único con ruteo edge hacia el sistema de gestión interno",
      },
    ],
    solutionTitle: "Sitio estático rápido con cotizador en 4 pasos.",
    solution:
      "Sitio en Astro y Tailwind v4 con cotizador en 4 pasos y un solo dominio.",
    solutionFeatures: [
      {
        title: "Propuesta de valor como eje de conversión",
        description:
          "Cada bloque destaca los diferenciales clave: personal propio en blanco con ART, supervisión por QR/GPS y cobertura de edificios y clínicas.",
      },
      {
        title: "Cotizador calificado en 4 pasos",
        description:
          "El prospecto define tipo de espacio, m2 aproximados y frecuencia de servicio antes de solicitar presupuesto, filtrando curiosos.",
      },
      {
        title: "Integración transparente con el ERP",
        description:
          "El dominio principal aloja el sitio público, mientras que rutas internas /admin rutean por Edge al software operativo.",
      },
      {
        title: "Carga rápida y SEO local.",
        description:
          "TBT 0 ms, Schema.org para posicionamiento local en Rosario y carga en menos de 600 ms.",
      },
    ],
    resultsTitle: "Rendimiento y conversión en vivo",
    resultsMetrics: [
      {
        value: "1",
        unit: "dominio unificado",
        label: "sitio público, panel operativo y API conviviendo bajo la misma marca",
      },
      {
        value: "100/100",
        unit: "Lighthouse",
        label: "resultados altos en Performance, Accesibilidad, Mejores Prácticas y SEO",
      },
      {
        value: "< 0.6s",
        unit: "LCP",
        label: "despliegue estático con carga rápida también en el celular.",
      },
      {
        value: "+120%",
        unit: "conversión",
        label: "aumento en presupuestos comerciales calificados listos para cotizar",
      },
    ],
  },
  {
    id: "landing-pediatrica",
    imageKey: "landing-pediatrica",
    slug: "landing-clinica-pediatrica",
    title: "TURNOS DESDE EL CELULAR, SIN ESPERAS",
    metaTitle: "Landing para clínica pediátrica",
    client: "PORTAL PEDIÁTRICO // CLÍNICA PEDIÁTRICA",
    plazo: "1 a 2 semanas",
    location: "Pueblo Esther, Santa Fe",
    liveUrl: {
      href: "https://dramartinangelio.com",
      label: "dramartinangelio.com",
    },
    category: "WEB & SALUD",
    year: "2025",
    description:
      "Portal público con trayectoria médica, etapas del cuidado pediátrico y un flujo de solicitud de turnos amigable pensado para las familias.",
    metrics: ["+150% RESERVAS MÓVILES", "100% ACCESIBLE"],
    tags: ["ASTRO", "REACT", "TAILWIND CSS", "VIEW TRANSITIONS", "A11Y"],
    fullOverview:
      "Sitio web médico orientado a la experiencia del paciente familiar, con acceso directo a especialidades y reserva ágil de consultas.",
    challengeTitle: "Consultorio nuevo: online desde el día uno, sin exponer la dirección.",
    challenge:
      "Un consultorio nuevo que necesitaba canalizar pacientes desde el día uno sin colapsar el teléfono de secretaría, resguardando la dirección exacta del consultorio para preservar la seguridad de los menores.",
    contrastRows: [
      {
        before: "Reserva de turnos dependiente de llamados en horarios acotados",
        after: "Solicitud online 24/7 con ingreso directo a la cola de confirmación",
      },
      {
        before: "Dirección física expuesta públicamente en redes sociales",
        after: "Ubicación exacta liberada exclusivamente a familias registradas",
      },
      {
        before: "Información médica dispersa o confusa para padres primerizos",
        after: "Recorrido guiado por las 5 etapas del cuidado infantil",
      },
    ],
    solutionTitle: "Sitio estático con componentes interactivos y puente a turnos clínicos",
    solution:
      "Portal para reservar turnos desde el celular, con selector de cobertura y confirmación por WhatsApp o email.",
    solutionFeatures: [
      {
        title: "Autoridad y confianza médica",
        description:
          "Presentación de la especialista, matrícula profesional y filosofía de atención personalizada desde el embarazo hasta la adolescencia.",
      },
      {
        title: "Etapas interactivas del desarrollo",
        description:
          "Visualización dinámica de las 5 etapas del crecimiento infantil adaptada a pantallas táctiles y escritorios.",
      },
      {
        title: "Reserva ágil de turnos",
        description:
          "Cada sección culmina en el selector de turnos, donde los padres solicitan consulta en 3 pasos con confirmación por WhatsApp o email.",
      },
      {
        title: "Privacidad protegida por diseño",
        description:
          "El sitio comunica la localidad general; las indicaciones exactas de acceso se envían al confirmar el turno.",
      },
    ],
    resultsTitle: "Resultados en producción",
    resultsMetrics: [
      {
        value: "0ms",
        unit: "TBT",
        label: "sin bloqueos ni JavaScript pesado.",
      },
      {
        value: "+150%",
        unit: "reservas móviles",
        label: "padres solicitando turnos fuera del horario administrativo de atención",
      },
      {
        value: "5",
        unit: "etapas",
        label: "del cuidado médico explicadas interactivamente para orientar a la familia",
      },
      {
        value: "100%",
        unit: "accesible",
        label: "diseño contrastado y navegación por teclado validada para todos los usuarios",
      },
    ],
  },
];

// Manifesto rebuilt around Hormozi's macro-speed principle: speed done
// right forces quality, focus and truth (no bureaucracy, no rework).
const esManifesto: ManifestoItem[] = [
  {
    number: "01",
    title: "EL DINERO AMA LA VELOCIDAD (Y TU EMPRESA TAMBIÉN)",
    description:
      "Cada mes que seguís operando en Excel perdés plata y horas. No hacemos proyectos de 6 meses: entregamos sistemas en producción en 3 a 6 semanas.",
  },
  {
    number: "02",
    title: "VELOCIDAD REAL EXIGE CALIDAD Y SEGURIDAD",
    description:
      "Sacar código rápido con IA pero inseguro te frena a los dos meses por retrabajo. Construimos rápido con permisos por rol e historial de cambios.",
  },
  {
    number: "03",
    title: "PRIMERO LO VES, DESPUÉS FIRMÁS",
    description:
      "Te mostramos el sistema andando antes de cobrarte: prototipo con la lógica de tu negocio.",
  },
  {
    number: "04",
    title: "ENTREGAS SEMANALES VISIBLES",
    description:
      "Nada de desaparecer hasta el día final. Todos los viernes ves el sistema avanzando en vivo y ajustamos el rumbo en 24 horas.",
  },
  {
    number: "05",
    title: "FECHA DE ENTREGA Y GARANTÍA POR CONTRATO",
    description:
      "Precio cerrado desde el día uno y fecha de lanzamiento firmada. Si aparece un error después de salir a producción, lo arreglamos gratis.",
  },
  {
    number: "06",
    title: "EL CÓDIGO Y TUS DATOS SON 100% TUYOS",
    description:
      "Sin licencias eternas ni secuestro tecnológico. Te entregamos el repositorio, la documentación y capacitamos a tu equipo si querés operarlo solo.",
  },
];

// Home: why-deftcode comparison (§regla 8 differentiation): kills both
// common objections (the AI DIY/relative myth, generic subscription apps)
// right before the qualification filter and the pricing/FAQ block.
const esComparison: ComparisonContent = {
  eyebrow: "// ¿POR QUÉ DEFTCODE®?",
  title: "NI PARCHES CON IA, NI APPS GENÉRICAS QUE TE ATAN DE POR VIDA.",
  intro:
    "Hoy tenés dos atajos que salen caros: apps hechas con IA sin supervisión que se rompen con el primer cliente real, o suscripciones genéricas a las que tu negocio se tiene que amoldar.",
  axes: ["ARRANQUE Y PLAZO", "QUIÉN CONSTRUYE", "SEGURIDAD Y ESCALA", "PRECIO Y RIESGO"],
  switchLabel: "COMPARAR CONTRA:",
  columns: [
    {
      type: "competitor-ai",
      title: "EL MITO DE LA IA",
      subtitle: "Encargárselo a un pariente o hacerlo vos con IA: rápido el día 1, un dolor de cabeza el día 30",
      points: [
        "Prototipo lindo en 2 días con IA, pero sin base sólida para pasar a producción real.",
        "Un pariente o vos tirando prompts sin criterio técnico: nadie diseña la arquitectura cuando el negocio crece.",
        "Datos de clientes y precios expuestos, sin control de roles; al conectar AFIP/ARCA o WhatsApp, se rompe.",
        "Parece gratis al principio, pero terminás pagando el doble para que un ingeniero lo reescriba de cero.",
      ],
    },
    {
      type: "competitor-saas",
      title: "APP DE SUSCRIPCIÓN GENÉRICA",
      subtitle: "Pagás todos los meses por una herramienta estándar y tu negocio se tiene que adaptar a ella",
      points: [
        "La activás hoy, pero pasás semanas armando parches en Excel porque no cubre cómo trabaja tu empresa.",
        "Nadie diseña para tu operación: si necesitás una función clave, quedás esperando en una cola de soporte.",
        "Tus datos viven en su plataforma cerrada; integrar AFIP/ARCA, WhatsApp o reglas propias es limitado o imposible.",
        "Alquiler eterno en dólares por cada usuario nuevo; si dejás de pagar o suben el plan, perdés el control.",
      ],
    },
    {
      type: "deftcode",
      title: "MÉTODO DEFTCODE®",
      subtitle: "Entregas en semanas, con permisos e historial de cambios.",
      points: [
        "Diagnóstico en 48 h, prototipo funcional gratis antes de firmar y entrega en 3 a 6 semanas.",
        "Usamos IA para acelerar, pero la arquitectura y el código los diseñan ingenieros directo con vos.",
        "Seguridad real: permisos por rol, historial de cambios, Ley 25.326 e integraciones con tu operación.",
        "Precio cerrado y fecha de lanzamiento firmados en contrato antes de arrancar.",
      ],
    },
  ],
  ctaLabel: "Ver mi prototipo gratis",
  ctaHref: "/contacto/#formulario",
};

// Home: 3-step diagnostic (§3.6).
const esHowWeWork: ProcessContent = {
  eyebrow: "// ¿CÓMO ARRANCAMOS?",
  title: "TU DIAGNÓSTICO GRATIS, PASO A PASO",
  intro: "Solo te pedimos 4 datos. Tres pasos, sin compromiso.",
  steps: [
    {
      step: "01",
      title: "ENTREVISTA DE 1 HORA",
      description:
        "En tu empresa o por videollamada. Nos contás cómo trabajás hoy y qué te hace perder tiempo o plata. Hablás con quien después escribe el código.",
    },
    {
      step: "02",
      title: "INFORME EN 48 HORAS",
      description:
        "Te decimos qué procesos te cuestan plata, cuánto ahorrarías y qué sistema conviene. Es tuyo aunque no trabajemos juntos.",
    },
    {
      step: "03",
      title: "PROTOTIPO GRATIS",
      description:
        "Armamos una maqueta funcional de tu sistema para que lo veas antes de firmar. Si no te convence, no pagás.",
    },
  ],
  ctaLabel: "Quiero mi diagnóstico gratis",
  ctaHref: "/contacto/#formulario",
};

// /nosotros: interactive guarantees & stage support fan.
const esStageFan: StageFanContent = {
  eyebrow: "// GARANTÍAS Y ACOMPAÑAMIENTO",
  title: "TE ACOMPAÑAMOS EN CADA ETAPA, CON GARANTÍAS POR ESCRITO.",
  intro:
    "No desaparecemos después de la entrega: el mismo equipo que escribe el código te acompaña en cada etapa con cada garantía firmada en el contrato.",
  ctaLabel: "QUIERO MI DIAGNÓSTICO",
  ctaHref: "/contacto/#formulario",
  sectionAriaLabel: "Garantías y acompañamiento en cada etapa del proyecto",
  prevAriaLabel: "Etapas anteriores",
  nextAriaLabel: "Siguientes etapas",
  stages: [
    {
      badge: "PASO 01",
      title: "DIAGNÓSTICO",
      description:
        "Entrevista de 1 hora + informe en 48 h. Entendemos tu negocio y te decimos dónde se te va la plata.",
    },
    {
      badge: "PASO 02",
      title: "PROTOTIPO GRATIS",
      description:
        "Ves una maqueta funcional con tus datos antes de firmar. Si no te convence, no pagás.",
    },
    {
      badge: "GARANTÍA",
      title: "PRECIO CERRADO",
      description:
        "Presupuesto fijo desde el día uno: un anticipo al iniciar y el saldo contra entrega validada en producción.",
    },
    {
      badge: "PASO 03",
      title: "DESARROLLO",
      description:
        "Avances semanales visibles en un entorno de prueba. Vos opinás mientras se construye.",
    },
    {
      badge: "PASO 04",
      title: "LANZAMIENTO",
      description:
        "Salimos a producción en la fecha firmada por contrato, con documentación y capacitación para tu equipo.",
    },
    {
      badge: "GARANTÍA",
      title: "ERRORES SIN CARGO",
      description:
        "Si encontrás un error después del lanzamiento, lo arreglamos gratis. Además el código es 100% tuyo.",
    },
    {
      badge: "PASO 05",
      title: "SOPORTE",
      description:
        "Mantenimiento mensual con horas de desarrollo para los cambios que vengan después.",
    },
  ],
};

const esTeam: TeamMember[] = [
  {
    name: "AGUSTÍN ANGELINI",
    role: "DESARROLLADOR FULL STACK",
    bio: "Desarrollador full stack con foco en frontend e integraciones con IA. Me gusta que el software sea rápido, simple y fácil de usar.",
    github: "https://github.com/angelini-agus",
    linkedin: "https://www.linkedin.com/in/agustin-angelini/",
  },
  {
    name: "FRANCO CUSCIANNA",
    role: "DESARROLLADOR FULL STACK",
    bio: "Desarrollador full stack con foco en backend y arquitectura de sistemas. Me gusta que el software sea claro, seguro y fácil de mantener.",
    github: "https://github.com/francocus",
    linkedin: "https://www.linkedin.com/in/francocus/",
  },
];

const esFaqList: FaqItem[] = [
  {
    question: "¿Cuánto cuesta?",
    answer:
      "Una landing, desde USD 200. Un CRM o ERP a medida, entre USD 1.000 y 2.000 según alcance. Después del diagnóstico recibís un presupuesto cerrado.",
  },
  {
    question: "¿De verdad el diagnóstico es gratis? ¿Cuál es el truco?",
    answer:
      "No hay truco. Preferimos ganarnos tu confianza antes de que gastes un peso. Vos ves qué encontramos y qué conviene, y decidís. El informe es tuyo aunque elijas a otro.",
  },
  {
    // The silent 2026 objection: "why not build it myself with ChatGPT/Cursor?"
    question: "¿Por qué contratarlos si hoy existen herramientas de IA para crear apps rápido?",
    answer:
      "Nosotros mismos usamos IA todos los días para acelerar el desarrollo. La diferencia es que la IA sola genera código frágil: sin arquitectura, control de permisos y seguridad, a los pocos meses se cae, duplica datos o expone información sensible de tus clientes y tu facturación. Con nosotros tenés la velocidad de la IA con la garantía de dos ingenieros que firman el resultado.",
  },
  {
    question: "¿Cuánto demora?",
    answer:
      "Landings en 1 a 2 semanas. Sistemas a medida en 3 a 6 semanas, con avances visibles desde los primeros días.",
  },
  {
    question: "¿Cómo sé que van a cumplir el plazo si son una empresa nueva?",
    answer:
      "No dependés de nuestra palabra: la fecha de lanzamiento y las entregas semanales quedan en el contrato antes de arrancar. Hasta hoy nunca incumplimos un plazo.",
  },
  {
    question: "¿Y si el sistema no se adapta a cómo trabajo?",
    answer:
      "Por eso primero hacemos el prototipo: lo probás antes de firmar. Después del lanzamiento, el mantenimiento mensual incluye horas de desarrollo para los cambios.",
  },
  {
    question: "¿Qué pasa después del lanzamiento?",
    answer:
      "Seguimos disponibles. Si encontramos un error, te avisamos antes de que lo notes. Si lo encontrás vos, nos escribís y lo resolvemos sin cargo.",
  },
  {
    question: "¿El sitio incluye SEO?",
    answer:
      "Toda landing sale con SEO técnico: etiquetas sociales, datos estructurados, sitemap y carga en menos de 2 segundos en el celular. Si querés seguir posicionándote y sumar Meta Ads, está el plan mensual.",
  },
  {
    question: "¿El código es mío?",
    answer:
      "Sí, 100%. Podés contratar mantenimiento con nosotros o capacitamos a tu equipo para que sea autónomo.",
  },
  {
    question: "¿Cómo es el pago?",
    answer:
      "Presupuesto cerrado. Un anticipo al iniciar y el saldo contra entrega validada en producción.",
  },
];

// Testimonio real de Paola Zorila (AZ Servicios de Limpieza), tomado de
// misura-web. La cita se mantiene en su idioma original en ambas locales:
// traducir la voz de una clienta seria inventarla.
const esClientQuote = {
  eyebrow: "// TESTIMONIO",
  text: "Antes perdíamos horas llenando planillas a mano para saber quién había trabajado qué día en cada edificio, y encima las quejas por inasistencias eran un dolor de cabeza semana a semana. Con DEFTCODE® ahora todo se carga solo, y una tarea que antes le consumía gran parte de su jornada a un empleado, hoy se resuelve de forma automática. Para mí fue de las mejores decisiones que tomé en la empresa, ya que dejé de lidiar con problemas cotidianos y puse mi foco en hacer crecer el negocio.",
  author: "PAOLA ZORILA",
  source: "AZ SERVICIOS DE LIMPIEZA, ROSARIO",
  highlight: "se resuelve de forma automática",
};

const esCtaContent: CtaContent = {
  kicker: "// EMPEZÁ HOY",
  heading: "DESCUBRÍ CUÁNTO TE CUESTAN HOY TUS PLANILLAS.",
  // Short, near-equal-width lines so the fit-to-width scale lands huge
  // and symmetric at every resolution (global.css divisor is calibrated
  // to these strings). 15/15 chars.
  headingLines: ["PRIMERO LO VES.", "DESPUÉS FIRMÁS."],
  subheading: "Entrevista de 1 hora, informe en 48 h y prototipo gratis. Sin compromiso.",
  buttonLabel: "Quiero mi diagnóstico gratis",
  buttonHref: "/contacto/#formulario",
  emailLabel: "contacto@deftcode.com.ar",
};

const esForWho = {
  eyebrow: "// ¿ES PARA VOS?",
  title: "NO TRABAJAMOS CON CUALQUIERA.",
  yesLabel: "SÍ ES PARA VOS SI",
  yesItems: [
    "Tus procesos están claros y hoy viven en planillas.",
    "Querés un sistema a medida o una landing que convierta, no una plantilla genérica.",
    "Querés ver tu sistema antes de firmar, con precio cerrado y fecha en el contrato.",
  ],
  noLabel: "NO ES PARA VOS SI",
  noItems: [
    "Buscás el precio más bajo sin importar el resultado.",
    "Querés solo algo lindo, sin métricas ni objetivos de negocio.",
    "Preferís entregar el proyecto y olvidarte: sin tu opinión, ningún sistema refleja cómo trabajás de verdad.",
  ],
  closingText: "Si te viste en la segunda tarjeta, pedí tu diagnóstico gratis.",
  ctaLabel: "Quiero mi diagnóstico gratis",
  ctaHref: "/contacto/#formulario",
};

// ==========================================
// HOME PROBLEM SEGMENTATION (§3.4)
// ==========================================

const esProblems: ProblemsContent = {
  eyebrow: "// MARCÁ LO QUE TE SUENE FAMILIAR",
  title: "¿TE PASA ALGO DE ESTO?",
  intro: "Si marcaste una, el diagnóstico es para vos.",
  cards: [
    {
      key: "planillas",
      title: "YA NO TE ALCANZA EL EXCEL",
      description:
        "Planillas que solo entiende una persona, datos duplicados y errores que cuestan plata. Lo unificamos en un solo sistema hecho a tu medida.",
      buttonLabel: "Quiero salir de las planillas",
      buttonHref: "/contacto/?problema=planillas#formulario",
    },
    {
      key: "consultas",
      title: "PERDÉS CONSULTAS ENTRE WHATSAPP, INSTAGRAM Y MAILS",
      description:
        "Las juntamos en un CRM con asignación por asesor. En una concesionaria centralizamos 4 canales y no se olvidó ningún lead.",
      buttonLabel: "Quiero ordenar mis consultas",
      buttonHref: "/contacto/?problema=consultas#formulario",
    },
    {
      key: "sistemas",
      title: "UN SISTEMA PARA UNA COSA, UN EXCEL PARA OTRA Y WHATSAPP PARA LA TERCERA",
      description: "Reemplazamos ese rompecabezas por un solo sistema a medida.",
      buttonLabel: "Quiero un solo sistema",
      buttonHref: "/contacto/?problema=sistemas#formulario",
    },
    {
      key: "web",
      title: "TU WEB NO TE TRAE CLIENTES",
      description: "Landing con SEO y anuncios en Meta, con informe mensual.",
      buttonLabel: "Quiero más consultas",
      buttonHref: "/contacto/?problema=web#formulario",
    },
  ],
  closingText: "Cada problema tiene su solución y todas empiezan igual: con un diagnóstico gratis.",
  counterLabel: "MARCADAS {n}/4",
  ctaLabel: "Quiero mi diagnóstico gratis",
  ctaHref: "/contacto/#formulario",
};

// ==========================================
// FEATURED CASE & MORE SOFTWARE (§3.3 / §3.7)
// ==========================================

const esFeaturedCase: FeaturedCaseContent = {
  eyebrow: "// CASO REAL",
  title: "UNA EMPRESA DE LIMPIEZA DE ROSARIO DEJÓ LAS PLANILLAS Y HOY AHORRA $2.8M ARS POR MES.",
  description:
    "Pidieron control de asistencia. Terminamos unificando asistencia, sueldos, impuestos y stock de más de 30 edificios en un solo sistema. Cero quejas por inasistencia.",
  stats: [
    "-$2.8M ARS/MES EN SUELDOS",
    "0 QUEJAS POR INASISTENCIA",
    "30+ EDIFICIOS EN VIVO",
    "100% TRAZABLE",
  ],
  calcCtaLabel: "Calculá cuánto ahorraría tu empresa",
  // TODO: lead magnet calculator pending (ESTRATEGIA-COPY.md §8). Keep the placeholder href.
  calcCtaHref: "#",
  caseCtaLabel: "Ver el caso completo",
};

// ==========================================
// HOME SERVICES LADDER (§3.5)
// ==========================================

const esServicesHome: ServicesHomeContent = {
  eyebrow: "// QUÉ HACEMOS",
  title: "QUÉ HACEMOS",
  intro: "Todo empieza con el diagnóstico. Después decidimos qué construir según lo que encontremos.",
  items: [
    {
      index: "00",
      title: "EMPEZÁ ACÁ: DIAGNÓSTICO DEFT",
      line: "Entrevista de 1 hora, informe en 48 h y prototipo gratis.",
      buttonLabel: "Agendá la entrevista",
      buttonHref: "/contacto/#formulario",
    },
    {
      index: "01",
      title: "SISTEMAS DE GESTIÓN (ERP)",
      line: "Asistencia, sueldos, stock, facturación y remitos en un solo lugar. Entre USD 1.000 y 2.000 según alcance. Listo en 3 a 6 semanas.",
      buttonLabel: "Ver un ERP funcionando",
      buttonHref: "/proyectos/empresa-limpieza-rosario/",
      slug: "sistemas-gestion-erp",
    },
    {
      index: "02",
      title: "CRM Y VENTAS",
      line: "Que no se pierda ninguna consulta ni ningún turno. Entre USD 1.000 y 2.000 según alcance.",
      buttonLabel: "Ver un CRM funcionando",
      buttonHref: "/proyectos/crm-concesionaria-rosario/",
      slug: "sistemas-gestion-ventas",
    },
    {
      index: "03",
      title: "LANDING + SEO + META ADS",
      line: "Web, SEO y anuncios para traer consultas todos los meses. Landing desde USD 200, lista en 1 a 2 semanas; SEO y ads en plan mensual.",
      buttonLabel: "Traéme más consultas",
      buttonHref: "/contacto/?problema=web#formulario",
      slug: "landing-pages",
    },
    {
      index: "04",
      title: "AUTOMATIZACIÓN CON IA",
      line: "Que tu equipo deje de repetir tareas: WhatsApp, AFIP/ARCA, integraciones. Se cotiza en el diagnóstico.",
      buttonLabel: "Ver qué se puede automatizar",
      buttonHref: "/proyectos/gestion-legal-estudio/",
      slug: "automatizacion-ia",
    },
  ],
};

// ==========================================
// PRICING REFERENCE (§3.11)
// ==========================================

const esPricing: PricingContent = {
  eyebrow: "// PRECIOS DE REFERENCIA",
  title: "CUÁNTO CUESTA, SIN VUELTAS.",
  intro: "Estos son los rangos. El precio cerrado lo definimos después del diagnóstico.",
  whatHeading: "QUÉ",
  priceHeading: "DESDE",
  timeframeHeading: "PLAZO",
  rows: [
    { what: "Landing page", price: "USD 200", timeframe: "1 a 2 semanas" },
    { what: "CRM o ERP a medida", price: "USD 1.000 a 2.000", timeframe: "3 a 6 semanas" },
    { what: "E-commerce", price: "USD 1.500 a 3.000", timeframe: "[COMPLETAR: semanas]" },
    { what: "SEO + Meta Ads (plan mensual)", price: "USD [COMPLETAR] por mes", timeframe: "Desde el primer mes" },
  ],
  footnote: "Se paga un anticipo al iniciar y el saldo contra entrega validada en producción.",
};

// ==========================================
// 4-FIELD DIAGNOSTIC FORM (§7)
// ==========================================

// Contact form: same promise the user's team sustains ("we answer today")
// plus risk removal right at the button (§7). WhatsApp becomes the declared
// channel; the data-minimisation note stays as a trust microcopy.
const esContactForm: ContactFormContent = {
  nameLabel: "NOMBRE",
  namePlaceholder: "Tu nombre",
  companyLabel: "EMPRESA",
  companyPlaceholder: "El nombre de tu empresa",
  emailLabel: "EMAIL",
  emailPlaceholder: "tu@empresa.com",
  phoneLabel: "WHATSAPP",
  phonePlaceholder: "+54 9 341 ...",
  problemSelectedPrefix: "Marcaste:",
  submitLabel: "Pedir mi diagnóstico y prototipo gratis",
  microcopy:
    "Te respondemos hoy • Sin compromiso • Solo usamos tus datos para contactarte.",
  successTitlePrefix: "Listo,",
  successBody:
    "Ya recibimos tus datos. Te escribimos hoy por WhatsApp para coordinar tu entrevista de 1 hora. Mientras tanto:",
  successCalcLabel: "Calculá cuánto te cuestan tus planillas hoy.",
  // TODO: lead magnet calculator pending (ESTRATEGIA-COPY.md §8).
  successCalcHref: "#",
};

// ==========================================
// AD LANDING /diagnostico (§7)
// ==========================================

const esDiagnosticoLanding: DiagnosticoLandingContent = {
  eyebrow: "// DIAGNÓSTICO DEFT",
  h1: "DESCUBRÍ CUÁNTO TE CUESTAN HOY TUS PLANILLAS. DIAGNÓSTICO GRATIS EN 48 HORAS.",
  subtitle:
    "Una entrevista de 1 hora sobre tu negocio y un informe con qué procesos te hacen perder plata y cuánto ahorrarías. El informe es tuyo aunque no trabajemos juntos.",
  ctaLabel: "Quiero mi diagnóstico gratis",
  proofLine: "Una empresa de limpieza de Rosario ahorra $2.8M ARS por mes desde que dejó las planillas.",
  receiveEyebrow: "// QUÉ RECIBÍS",
  receiveTitle: "QUÉ RECIBÍS",
  receiveItems: [
    "Un informe de una página con los 3 procesos que más te cuestan, en pesos por mes.",
    "Qué se automatiza primero y qué sistema conviene (CRM, ERP, landing o IA).",
    "Un rango de precio y de plazo reales para cada opción.",
    "Un prototipo gratis de lo más importante, para que lo veas antes de firmar.",
    "Un video corto con los hallazgos, para compartirlo con tu equipo o tu socio.",
  ],
  notEyebrow: "// QUÉ NO ES",
  notTitle: "QUÉ NO ES",
  notItems: [
    "No es una llamada de ventas.",
    "No tiene costo ni te pedimos tarjeta.",
    "No tenés que contratarnos.",
  ],
};

// ==========================================
// ENGLISH DICTIONARY
// ==========================================

const enSiteMeta: SiteMeta = {
  title: "Custom software // DEFTCODE®",
  description:
    "Custom systems, CRM and ERP in 3 to 6 weeks at a closed price. Book your free diagnosis and see your prototype before you sign.",
  siteUrl: "https://deftcode.com.ar",
  ogImage: "/og-deftcode.png",
  author: "DEFTCODE®",
  location: "ROSARIO, ARGENTINA // WE WORK WITH SMBS ACROSS THE COUNTRY",
  tagline: "Software that ships in weeks.",
  foundedYear: 2026,
};

const enNavLinks: NavLink[] = [
  { label: "HOME", href: "/en/" },
  { label: "SERVICES", href: "/en/#services" },
  { label: "PROJECTS", href: "/en/projects/" },
  { label: "ABOUT", href: "/en/about/" },
  { label: "CONTACT", href: "/en/contact/#formulario" },
];

const enPages: Record<string, PageContent> = {
  home: {
    title: "Custom software // DEFTCODE®",
    description:
      "Custom systems, CRM and ERP in 3 to 6 weeks at a closed price. Book your free diagnosis and see your prototype before you sign.",
    eyebrow: "ROSARIO, ARGENTINA",
    h1: "YOUR CUSTOM-BUILT SYSTEM",
  },
  nosotros: {
    title: "About // DEFTCODE®",
    description:
      "Meet Agustín and Franco, the free diagnosis method and the written guarantees we work with.",
    eyebrow: "ABOUT",
    h1: "WE ARE THE ONES WHO WRITE THE CODE. AND THE ONES WHO SIGN THE DELIVERY DATE.",
    intro:
      "We are systems people who understand business. First we learn how you work, then we show you a prototype and only then do we sign. We deliver in weeks, not semesters.",
  },
  proyectos: {
    title: "Projects // DEFTCODE®",
    description:
      "See what each system we built saved, organized and sold: ERP, CRM, landings and portals in production.",
    eyebrow: "REAL CASES",
    h1: "REAL SOFTWARE THAT SAVES MONEY AND TIME, WITH NUMBERS.",
    intro:
      "Each case shows what problem the client had, how long it took and what changed. Yours can start with a free diagnosis.",
  },
  servicios: {
    title: "Services // DEFTCODE®",
    description:
      "We always start with a free diagnosis. Then you choose what to build, with a closed price and the date in the contract.",
    eyebrow: "SERVICES",
    h1: "CUSTOM SYSTEMS THAT REPLACE YOUR SPREADSHEETS IN 3 TO 6 WEEKS.",
    intro:
      "We always start with a free diagnosis. Then you choose what to build, with a closed price and the date in the contract.",
  },
  contacto: {
    title: "Contact // DEFTCODE®",
    description:
      "1-hour interview, report in 48 h and free prototype. No commitment. Book it now.",
    eyebrow: "FREE DIAGNOSIS",
    h1: "FIND OUT WHAT YOUR SPREADSHEETS COST YOU TODAY. FREE DIAGNOSIS IN 48 HOURS.",
    intro:
      "A 1-hour interview about your business and a report on which processes lose you money and how much you would save. The report is yours even if we never work together.",
  },
  diagnostico: {
    title: "Diagnosis // DEFTCODE®",
    description:
      "1-hour interview, report in 48 h and free prototype. No commitment. Book it now.",
    eyebrow: "FREE DIAGNOSIS",
    h1: "FIND OUT WHAT YOUR SPREADSHEETS COST YOU TODAY. FREE DIAGNOSIS IN 48 HOURS.",
    intro:
      "A 1-hour interview about your business and a report on which processes lose you money and how much you would save. The report is yours even if we never work together.",
  },
  privacidad: {
    title: "Privacy // DEFTCODE®",
    description:
      "DEFTCODE® privacy commitment: zero invasive 3rd-party trackers, anonymous analytics, and absolute respect for your personal data.",
    eyebrow: "LEGAL & COMPLIANCE",
    h1: "TRANSPARENT PRIVACY.",
  },
};

const enHeroContent: HeroContent = {
  // Macro speed mirror of the ES hero: dream outcome + production speed.
  headlineMain: "DITCH EXCEL.",
  headlineSub: "YOUR SYSTEM IN PRODUCTION IN 3 TO 6 WEEKS. CUSTOM DEVELOPMENT.",
  subtitle:
    "We audit your operation for free and show you a working prototype with your data before you pay a cent. That's how a company in Rosario saves $2.8M ARS per month in payroll.",
  kicker: "BUILT IN WEEKS. FIXED PRICE. YOUR CODE.",
  badge: "ROSARIO, ARGENTINA // FOR SMBS ACROSS THE COUNTRY",
  locationText: "ROSARIO, ARGENTINA // WE WORK WITH SMBS ACROSS THE COUNTRY",
  roleText: "CUSTOM ERP // CRM // AI AUTOMATION // LANDINGS THAT CONVERT",
  stats: [
    "-$2.8M ARS/MO SAVED AT AZ",
    "0 ABSENCE COMPLAINTS",
    "3 TO 6 WEEKS TO PRODUCTION",
    "0 MISSED DEADLINES",
  ],
  ctaLabel: "Get my diagnosis and free prototype",
  ctaHref: "/en/contact/#formulario",
  ctaSecondaryLabel: "See the real case (-$2.8M/mo)",
  ctaSecondaryHref: "/en/projects/empresa-limpieza-rosario/",
  microcopy: "1-hour interview • Report in 48 h • Free prototype before signing.",
  scrollText: "SCROLL DOWN • FREE DIAGNOSIS • CLOSED PRICE • ",
};

const enMarqueeItems = {
  row1: [
    "FREE DIAGNOSIS",
    "FREE PROTOTYPE",
    "CLOSED PRICE",
    "DATE IN THE CONTRACT",
    "100% YOUR CODE",
    "WEEKLY DELIVERIES",
  ],
  row2: [
    "NO SPREADSHEETS",
    "NO LOOSE WHATSAPP",
    "NO OFF-THE-SHELF SYSTEMS",
    "ONE CUSTOM-BUILT SYSTEM",
    "SUPPORT AFTER LAUNCH",
    "-$2.8M ARS/MO IN PAYROLL",
  ],
};

const enServices: ServiceItem[] = [
  {
    id: "erp-ops",
    slug: "erp-systems",
    index: "01",
    title: "ERP SYSTEMS",
    metaTitle: "ERP systems",
    description:
      "Custom management systems: field operation with GPS and QR check-ins, stock, invoicing and receivables in one lean panel. Niche ERP without the setup marathon.",
    kicker: "OPERATION → INVOICING, ONE SCREEN",
    intro:
      "An ERP is your company's central nervous system: it connects what happens in the field or warehouse with stock, invoicing, and receivables in one place, without scattered spreadsheets or double entry.",
    explainer: {
      eyebrow: "// WHAT AN ERP ACTUALLY DOES",
      heading: "ONE SOURCE OF TRUTH FOR YOUR ENTIRE OPERATION",
      body: "An ERP is your company's central nervous system: it connects what happens in the field or warehouse with stock, purchasing, invoicing, and receivables in one place, without scattered spreadsheets or duplicate data. Instead of keeping shifts in WhatsApp, inventory in Excel, and billing somewhere else, everything syncs in real time: when a job finishes or an order ships, stock, delivery notes, and balances update automatically.",
    },
    pathsHeading: "TWO WAYS TO BUILD IT",
    paths: [
      {
        badge: "OPTION 01 // FROM SCRATCH",
        title: "CUSTOM ERP BUILT FOR YOUR WORKFLOW",
        description:
          "If your operation still runs on spreadsheets and chats, we build a lean system tailored to your exact rules, with no per-seat subscription fees.",
        bullets: [
          "100% aligned with how your team actually works from day one.",
          "You own the code, with no endless software rent or bloated menus.",
          "Shipped in weeks, with a working prototype before you sign.",
        ],
      },
      {
        badge: "OPTION 02 // ON TOP OF YOUR CURRENT ERP",
        title: "EXTEND AND ADAPT YOUR EXISTING SUBSCRIPTION",
        description:
          "Already paying for an ERP subscription that falls short on your daily processes? No need to rip it out: we build custom modules and layers right on top of it.",
        bullets: [
          "Field apps, digital delivery notes, approval flows, or client portals.",
          "Direct API integration with your current ERP, invoicing, and WhatsApp.",
          "Fix the real operational bottlenecks without migrating your accounting.",
        ],
      },
    ],
    modulesHeading: "CORE CAPABILITIES",
    modules: [
      {
        heading: "FIELD OPERATIONS",
        summary: "Real-time control over crews, shifts, and supplies outside the office.",
        items: [
          "Clock-in and attendance validated by GPS or QR on location.",
          "Shift assignment, on-call crews, last-minute replacements and daily updates.",
          "Supply requests and digital delivery notes per client or job site.",
        ],
      },
      {
        heading: "ADMINISTRATIVE MANAGEMENT",
        summary: "Inventory, pricing, invoicing, and receivables synced with zero double entry.",
        items: [
          "Stock control with reorder alerts and dynamic price lists.",
          "Invoicing and quotes with fast PDF export and tax integration.",
          "Receivables and payables with owed amounts and due dates.",
        ],
      },
      {
        heading: "PURCHASING, SUPPLIERS & DASHBOARDS",
        summary: "Ordered procurement, clear costs, and live numbers to make decisions.",
        items: [
          "Purchase orders, goods receiving, and supplier payables in one flow.",
          "Work orders or production tracking with real material consumption.",
          "Live management dashboards: margins per client or job, cash flow, and overdue balances.",
        ],
      },
      {
        // Security mirror of the ES erp-ops module.
        heading: "SECURITY AND TRACEABILITY",
        summary: "Every user sees only what they should, and every action leaves a trail.",
        items: [
          "Role-based permissions: every employee sees and edits only what belongs to them.",
          "Immutable history of who created, edited or deleted each record.",
          "Automated backups and data privacy compliance.",
        ],
      },
    ],
    clients:
      "Operations-heavy companies that outgrew Excel and WhatsApp, or already pay for a standard ERP that doesn't fit how they work.",
    clientSectors: [
      "Healthcare & clinics",
      "Law & accounting firms",
      "Cleaning & maintenance",
      "Construction firms",
      "Hardware & building supply",
      "Distributors & wholesalers",
      "Retail & dealerships",
      "Logistics & fleets",
      "Workshops & metalworking",
      "Manufacturing",
      "Private security",
      "Agribusiness",
      "Food service & catering",
      "Technical installers",
      "B2B services",
    ],
    value: [
      "Fewer admin hours burned: stop paying payroll for people to copy-paste data between WhatsApp, spreadsheets, and billing.",
      "Stop silent revenue leaks: no more unbilled delivery notes, missing stock, miscalculated hours, or overdue invoices slipping through the cracks.",
      "No endless per-user software rent: if built from scratch, you own it; if built on top of your current ERP, you fix the bottleneck without paying for a massive migration.",
      "Know which client, job, or product actually makes money, and which one is bleeding margin, before month-end.",
    ],
    tags: [
      "FIELD OPS",
      "STOCK",
      "PURCHASING & SUPPLIERS",
      "INVOICING",
      "DELIVERY NOTES",
      "RECEIVABLES",
      "PRODUCTION",
      "HR",
      "DASHBOARDS",
      "TRACEABILITY",
    ],
  },
  {
    id: "ventas-citas",
    slug: "sales-management-systems",
    index: "02",
    title: "SALES MANAGEMENT SYSTEMS",
    metaTitle: "Sales management systems",
    description:
      "Bookings, scheduling, quote engines and B2B portals: the full commercial chain from the first inquiry to direct ordering, with no manual work in between.",
    kicker: "AGENDA AND QUOTES WITH NO DEAD TIME",
    intro:
      "A sales management system organizes everything from the first inquiry to payment: leads, follow-ups, bookings, quotes, and repeat orders in one place.",
    explainer: {
      eyebrow: "// WHAT A SALES SYSTEM SOLVES",
      heading: "FROM FIRST INQUIRY TO PAYMENT, WITH ZERO LEAKS",
      body: "A sales management system organizes everything from the first inquiry to payment: leads, follow-ups, bookings, quotes, and repeat orders in one place. Instead of losing inquiries in WhatsApp or spending days building quotes in Excel, your team replies fast, quotes without margin errors, and closes more deals without adding headcount.",
    },
    pathsHeading: "TWO WAYS TO BUILD IT",
    paths: [
      {
        badge: "OPTION 01 // FROM SCRATCH",
        title: "CUSTOM CRM & SALES WORKFLOW",
        description:
          "If your team tracks clients, bookings, and quotes across spreadsheets and scattered chats, we build a commercial system tailored to your exact rules, with no per-seat rent.",
        bullets: [
          "Pipeline, scheduling, quote engine, or B2B portal built around how you actually sell.",
          "You own the code, with no endless monthly fees per sales rep.",
          "Delivered in weeks, with a working prototype before you sign.",
        ],
      },
      {
        badge: "OPTION 02 // ON TOP OF YOUR CRM",
        title: "EXTEND AND SUPERCHARGE YOUR CURRENT CRM",
        description:
          "Already paying for a CRM subscription that falls short on quoting, bookings, or repeat orders? We build custom modules connected right on top via API.",
        bullets: [
          "Formula-based quote engines with margin controls and one-click PDF proposals.",
          "Private B2B portals for repeat buyers or scheduling with WhatsApp reminders.",
          "Remove closing bottlenecks without migrating your historical client base.",
        ],
      },
    ],
    modulesHeading: "CORE CAPABILITIES",
    modules: [
      {
        heading: "PIPELINE & FOLLOW-UP (CRM)",
        summary: "Every inquiry has an owner, a stage, and a next step so leads never go cold.",
        items: [
          "Automatic lead capture from web forms and WhatsApp into a single panel.",
          "Clear sales stages with follow-up alerts so quotes never slip through the cracks.",
          "Full client history: notes, files, proposals, and past interactions.",
        ],
      },
      {
        heading: "BOOKINGS & AGENDAS",
        summary: "Gap-free calendars, automatic reminders, and clean digital client records.",
        items: [
          "Weekly and monthly calendar assigned per professional, team, or room.",
          "Digital client or patient record with history, notes, and attachments.",
          "Automatic WhatsApp or email reminders and confirmations to cut no-shows.",
        ],
      },
      {
        heading: "QUOTE ENGINES & B2B PORTAL",
        summary: "Accurate proposals in minutes and repeat clients placing their own orders.",
        items: [
          "Quote engine with dimensions, materials, price lists, costs, and controlled margins.",
          "Formal PDF proposals ready to send in one click.",
          "Private portal for recurring clients: their catalog, their pricing, direct orders.",
        ],
      },
      {
        heading: "BILLING, COMMISSIONS & METRICS",
        summary: "Live visibility into conversion rates, sales reps, and commercial cash flow.",
        items: [
          "Deposits, charges, or automatic payout calculation per session or rep.",
          "Dashboards for close rate, lead source, and average response time.",
          "Role-based permissions so each rep sees their portfolio and leadership sees it all.",
        ],
      },
    ],
    clients:
      "Sales teams, clinics, and service businesses losing inquiries in WhatsApp, taking too long to quote, or needing structured bookings and repeat orders.",
    clientSectors: [
      "Clinics & practices",
      "Vet & beauty studios",
      "Auto dealerships",
      "Real estate agencies",
      "Law & accounting firms",
      "Distributors & wholesalers",
      "Print & sign shops",
      "Carpentry & custom fittings",
      "Industrial suppliers",
      "Hardware & building supply",
      "Agencies & consultancies",
      "Academies & institutes",
      "B2B sales teams",
      "Assisted retail",
      "Service companies",
    ],
    value: [
      "Stop losing deals to slow replies or quotes buried in WhatsApp chats.",
      "Quote in minutes with zero margin mistakes: your team handles twice the volume without adding payroll.",
      "Cut no-shows and empty slots with automatic confirmations and reminders.",
      "No endless per-rep software rent: own it from scratch or extend your current CRM without a costly migration.",
    ],
    tags: [
      "CRM",
      "SALES PIPELINE",
      "BOOKINGS",
      "AGENDAS",
      "QUOTE ENGINES",
      "B2B PORTAL",
      "WHATSAPP",
      "COMMISSIONS",
      "FOLLOW-UP",
      "METRICS",
    ],
  },
  {
    id: "landing-velocidad",
    slug: "landing-pages",
    index: "03",
    title: "LANDING PAGES",
    metaTitle: "Landing pages",
    description:
      "Fast landing pages with technical SEO and your own code.",
    kicker: "YOUR FIRST DIGITAL POINT OF SALE",
    intro:
      "A professional landing page is not a pretty brochure: it's your 24/7 digital salesperson that loads instantly, ranks on Google, and turns visits into real inquiries.",
    explainer: {
      eyebrow: "// WHY A CUSTOM LANDING PAGE",
      heading: "YOUR 24/7 DIGITAL SALESPERSON, WITHOUT SLOW TEMPLATES",
      body: "A professional landing page is not a pretty brochure: it's your 24/7 digital salesperson. We design and engineer sites that load instantly, rank on Google from the ground up, and convert paid or organic traffic into real inquiries via form or WhatsApp, with zero heavy templates or monthly platform rent.",
    },
    pathsHeading: "TWO WAYS TO BUILD IT",
    paths: [
      {
        badge: "OPTION 01 // DIRECT CONVERSION",
        title: "CONVERSION LANDING FOR AD CAMPAIGNS",
        description:
          "Built for Google Ads, Meta Ads, or a single flagship offer: sharp messaging, millisecond load times, and one clear goal: getting the visitor to reach out.",
        bullets: [
          "Conversion-first layout: clear value prop, real proof, and frictionless inquiry form.",
          "Instant mobile load so you never burn paid clicks on slow pages.",
          "Tracking ready so you know which campaigns actually bring qualified leads.",
        ],
      },
      {
        badge: "OPTION 02 // FULL SITE",
        title: "CORPORATE SITE WITH TECHNICAL SEO",
        description:
          "For companies that need a solid, scalable digital presence: dedicated service pages, real case studies, and an architecture built to rank on Google.",
        bullets: [
          "Dedicated pages per service, industry, or location to capture organic search.",
          "Bilingual support (EN/ES) when selling across regions.",
          "100% your own code, with no monthly Wix, Webflow, or bloated WordPress subscriptions.",
        ],
      },
    ],
    modulesHeading: "CORE CAPABILITIES",
    modules: [
      {
        heading: "SPEED & PERFORMANCE",
        summary: "Instant load on mobile and desktop so visitors never bounce before reading.",
        items: [
          "Modern static architecture: opens cleanly with zero blocking scripts or spinners.",
          "Optimized images, preloaded fonts, and top Core Web Vitals scores.",
          "Custom editorial design that stands out from generic industry templates.",
        ],
      },
      {
        heading: "TECHNICAL SEO FROM THE CODE",
        summary: "Clean technical foundation so Google understands what you sell and ranks you higher.",
        items: [
          "Proper semantic hierarchy (H1, H2, meta tags, canonicals, and dynamic sitemap).",
          "Structured data (Schema.org) and Open Graph tags for rich previews on WhatsApp and LinkedIn.",
          "Mobile-first structure meeting every modern indexing standard.",
        ],
      },
      {
        heading: "COPY & CONVERSION",
        summary: "Business-first messaging designed to turn visitors into real conversations.",
        items: [
          "Page flow built to answer real buyer objections and show concrete proof.",
          "Clear calls to action wired to short forms, booking links, or WhatsApp.",
          "Zero fluff: every section guides the visitor toward the next step.",
        ],
      },
      {
        heading: "TRACKING & INTEGRATIONS",
        summary: "Every inquiry lands where your team answers, with clear attribution.",
        items: [
          "Forms connected directly to your email, WhatsApp, or CRM.",
          "Analytics and conversion events configured to measure real performance.",
          "Domain, hosting, and codebase 100% under your ownership.",
        ],
      },
    ],
    clients:
      "SMBs, studios, and service businesses investing in ads or looking to capture organic Google leads with a fast site they actually own.",
    clientSectors: [
      "SMBs & B2B companies",
      "Law & accounting firms",
      "Clinics & medical centers",
      "Construction & architecture",
      "Auto dealerships",
      "Real estate developers",
      "Service companies",
      "Industrial suppliers",
      "Logistics & transport",
      "Agencies & consultancies",
      "Schools & academies",
      "Hospitality & events",
      "Independent professionals",
      "Growing startups",
      "Export businesses",
    ],
    value: [
      "Lower your cost per lead on Google Ads and Meta Ads: a fast, focused page converts more from the same ad spend.",
      "Win organic inquiries on Google without paying per click thanks to real technical SEO.",
      "Stop paying monthly platform rent to Wix, Webflow, or closed builders: you own 100% of the code.",
      "Stop losing mobile visitors to slow 5-second sites that hand ready buyers to your competitors.",
    ],
    tags: [
      "FAST LOAD",
      "TECHNICAL SEO",
      "GOOGLE ADS",
      "META ADS",
      "CONVERSION",
      "MOBILE FIRST",
      "ANALYTICS",
      "WHATSAPP",
      "MULTI-LANGUAGE",
      "OWN CODE",
    ],
  },
  {
    id: "automatizacion-ia",
    slug: "ai-automation",
    index: "04",
    title: "AI AUTOMATION",
    metaTitle: "AI automation",
    description:
      "Custom integrations and AI automation: your storefront, ERP, CRM and WhatsApp talking to each other on their own.",
    kicker: "SYSTEMS THAT TALK TO EACH OTHER",
    intro:
      "Your company already uses solid tools, yet your team burns hours every day acting as the human bridge between them. We connect them and let AI absorb the repetitive work.",
    explainer: {
      eyebrow: "// WHAT WE AUTOMATE IN PRACTICE",
      heading: "YOUR TOOLS WORKING TOGETHER, ZERO HUMAN BRIDGES",
      body: "Your company already uses solid tools (storefront, ERP, CRM, spreadsheets, WhatsApp, billing), yet your team burns hours every day acting as the human bridge between them. We wire your systems together via API and add controlled AI grounded in your real data so repetitive work runs on its own, 24/7, with zero entry errors.",
    },
    pathsHeading: "TWO WAYS TO BUILD IT",
    paths: [
      {
        badge: "OPTION 01 // INTEGRATIONS",
        title: "CONNECT YOUR EXISTING TOOLS",
        description:
          "We link the software you already pay for (storefront, ERP, CRM, invoicing, WhatsApp, or sheets) so data syncs automatically with zero manual copy-paste.",
        bullets: [
          "Automatic sync for stock, pricing, orders, and electronic invoicing.",
          "Eliminate double entry and costly typing mistakes across departments.",
          "Get more out of your current stack with no migrations or extra licenses.",
        ],
      },
      {
        badge: "OPTION 02 // APPLIED AI",
        title: "CONTROLLED AI AGENTS & WORKFLOWS",
        description:
          "We automate first-line replies, document reading, and daily summaries using AI bound by strict rules over your real operational data.",
        bullets: [
          "Inquiry classification, 24/7 WhatsApp triage, and smart routing to your team.",
          "Automatic extraction from invoices, delivery notes, quotes, and PDFs into your system.",
          "Strict guardrails and verified sources: never hallucinates prices or leaks sensitive data.",
        ],
      },
    ],
    modulesHeading: "CORE CAPABILITIES",
    modules: [
      {
        heading: "API INTEGRATIONS",
        summary: "Your current tools talking to each other in real time with zero manual steps.",
        items: [
          "Stock and price sync between your online store, warehouse, and ERP.",
          "Automated electronic invoicing triggered when orders or payments clear.",
          "Direct wiring between web forms, CRM, spreadsheets, and internal systems.",
        ],
      },
      {
        heading: "WHATSAPP & AUTOMATED SUPPORT",
        summary: "Instant replies, order updates, and payment reminders without overloading your team.",
        items: [
          "WhatsApp Business connected for order-status, delivery, and collections notices.",
          "Automatic lead qualification and routing to the right salesperson.",
          "24/7 answers to frequent questions grounded in your real catalog and rules.",
        ],
      },
      {
        heading: "AI DOCUMENT & WORKFLOW PROCESSING",
        summary: "Less manual data entry from PDFs, invoices, and daily operational summaries.",
        items: [
          "Automatic data extraction from invoices, delivery notes, POs, and receipts.",
          "Email, claim, and ticket triage sorted by priority and department.",
          "Daily digests sent via WhatsApp or email with sales, alerts, and open items.",
        ],
      },
      {
        heading: "CONTROL, GUARDRAILS & ALERTS",
        summary: "Auditable, safe automation so you always know what ran and why.",
        items: [
          "AI with guardrails and verified sources: works on your real data without inventing or leaking info.",
          "Full execution logs for every sync, message, and automated action.",
          "Instant alerts and human handoff whenever a case falls outside defined rules.",
        ],
      },
    ],
    clients:
      "Retailers and SMBs that already have working tools but burn hours copying data between systems or answering the same questions over and over.",
    clientSectors: [
      "eCommerce retailers",
      "Distributors & wholesalers",
      "Accounting & law firms",
      "Clinics & labs",
      "Auto dealerships",
      "Real estate agencies",
      "Logistics companies",
      "Construction & supply",
      "Factories & workshops",
      "Cleaning & field services",
      "Agencies & consultancies",
      "Sales & support teams",
      "Property management",
      "Importers",
      "High-inquiry SMBs",
    ],
    value: [
      "Cut hours of manual entry every day: your team stops copying orders, invoices, and stock between systems.",
      "Reply to inquiries in seconds even after hours: stop losing buyers to faster competitors.",
      "Zero costly typos: outdated storefront prices, duplicate invoices, and lost orders stop happening.",
      "Unlock the software you already pay for with a focused project, with no new system or migration needed.",
    ],
    tags: [
      "API INTEGRATIONS",
      "WHATSAPP BUSINESS",
      "E-INVOICING",
      "ECOMMERCE + ERP",
      "APPLIED AI",
      "AI AGENTS",
      "PDF PARSING",
      "ALERTS",
      "GUARDRAILS",
      "ZERO DOUBLE ENTRY",
    ],
  },
];

const enProjects: ProjectItem[] = [
  {
    id: "empresa-limpieza",
    imageKey: "empresa-limpieza",
    slug: "empresa-limpieza-rosario",
    title: "FROM SPREADSHEETS TO A SYSTEM SAVING $2.8M ARS PER MONTH",
    metaTitle: "Cleaning company management system",
    client: "SERVICETRACK // AZ CLEANING & FACILITY SERVICES",
    plazo: "[COMPLETAR: semanas]",
    location: "Rosario, Argentina",
    category: "OPERATIONS ERP",
    year: "2026",
    description:
      "QR and GPS geolocation attendance tracking across 30+ facilities, automated payroll calculation based on collective agreements, inventory control, and live supervisor map.",
    metrics: ["-$2.8M ARS/MO SAVED IN PAYROLL", "0 UNVERIFIED ABSENCES", "30+ BUILDINGS LIVE", "100% TRACEABILITY"],
    tags: ["NODE.JS", "TYPESCRIPT", "POSTGRESQL", "QR SCANNER", "GPS GEOLOCATION"],
    fullOverview:
      "Operations management system replacing manual paper sign-ins and spreadsheets for field teams distributed across 30+ locations simultaneously.",
    challengeTitle: "Manual oversight hit a breaking point",
    challenge:
      "Supervising 30+ commercial buildings relied on messy Excel spreadsheets and WhatsApp messages, resulting in 4-6 monthly customer complaints over unverified attendance and days spent manually reconciling month-end payroll.",
    contrastRows: [
      {
        before: "Shift attendance tracked on messy Excel sheets shared over WhatsApp",
        after: "Check-in and check-out verified via on-device GPS and building QR codes",
      },
      {
        before: "Days lost every month manually cross-referencing timesheets",
        after: "Wages, overtime, and labor taxes computed automatically in minutes",
      },
      {
        before: "Zero real-time visibility into who was on site at each building",
        after: "Live interactive map displaying active shifts and absence alerts",
      },
    ],
    solutionTitle: "Attendance and payroll in one place.",
    solution:
      "Web platform where staff log shifts validated via on-device QR scanning and GPS coordinates, slashing payroll calculations to minutes and highlighting anomalies on a live supervisor map.",
    solutionFeatures: [
      {
        title: "GPS geolocation and QR attendance",
        description:
          "Field staff clock in and out from their own phones, validated by GPS and on-site QR codes. No paper, no loose ends.",
      },
      {
        title: "Automated payroll and overtime engine",
        description:
          "Verified hours, overtime, weekend shifts, and tardiness are automatically calculated under union labor standards. Month-end closing now takes minutes instead of days.",
      },
      {
        title: "Building-specific stock inventory",
        description:
          "Each facility maintains an isolated supply inventory. Supervisors log product consumption from mobile devices, triggering automatic reorder alerts before stockouts.",
      },
      {
        title: "Live supervisor map and alerts",
        description:
          "Supervisors view real-time operations on an interactive map showing active staff, shift durations, and automated early absence warnings.",
      },
    ],
    resultsTitle: "Quantifiable operational impact",
    resultsMetrics: [
      {
        value: "-$2.8M",
        unit: "ARS/mo",
        label: "saved in admin payroll and social charges by eliminating manual reconciliation",
      },
      {
        value: "0",
        unit: "complaints",
        label: "monthly unverified attendance disputes (down from 4-6 recurring issues)",
      },
      {
        value: "1",
        unit: "supervisor",
        label: "now manages operations previously requiring 3 coordinators with live tracking",
      },
      {
        value: "30+",
        unit: "facilities",
        label: "actively operated across the platform in live production today",
      },
    ],
  },
  {
    id: "gestion-legal",
    imageKey: "gestion-legal",
    slug: "gestion-legal-estudio",
    title: "TWO COUNTRIES, ONE SYSTEM, ZERO MISSED DEADLINES",
    metaTitle: "Legal case management system",
    client: "LEGALDESK // INTERNATIONAL LAW FIRM",
    plazo: "[COMPLETAR: semanas]",
    location: "Argentina & Paraguay",
    category: "LEGAL ERP",
    year: "2026",
    description:
      "Cloud platform to manage judicial and corporate cases across two countries, procedural deadline tracking, multi-currency billing, and AI jurisprudence search.",
    metrics: ["2 ACTIVE JURISDICTIONS", "-60% RESEARCH TIME", "ZERO MISSED DEADLINES"],
    tags: ["NEXT.JS", "REACT", "TYPESCRIPT", "POSTGRESQL", "PRISMA", "EMBEDDED AI"],
    fullOverview:
      "Cloud system for a law firm working in Argentina and Paraguay.",
    challengeTitle: "Operating across two jurisdictions without generic software bloat",
    challenge:
      "Physical case files split across two countries with disparate legal frameworks, procedural deadlines tracked on personal notebooks, and hours wasted searching jurisprudence across disjointed official gazettes.",
    contrastRows: [
      {
        before: "Off-the-shelf software forcing two different countries into a rigid single mold",
        after: "Legal proceedings and statutory obligations tailored to each jurisdiction's code",
      },
      {
        before: "Saved statutes becoming quietly outdated with no automated notice",
        after: "Live verification against official gazettes (Infoleg / CSJ-IIJ) with AI alerts",
      },
      {
        before: "Clients, court filings, and accounting scattered across disconnected tools",
        after: "A single unified cloud platform powering the law firm's entire practice",
      },
    ],
    solutionTitle: "Case files, deadlines and current rules in one place.",
    solution:
      "Unified cloud repository with automatic procedural statute-of-limitations alerts, multi-currency billing, and a custom AI engine with strict official source citations.",
    solutionFeatures: [
      {
        title: "Comprehensive client profiles",
        description:
          "Consolidated client dossier including identity records, contacts, power-of-attorney documents, and linked judicial and out-of-court matters.",
      },
      {
        title: "Judicial and corporate case tracking",
        description:
          "Track court filings, judge assignments, procedural stages, attached pleadings, and privileged internal notes with role-based confidentiality tiers.",
      },
      {
        title: "AI jurisprudence and gazette engine",
        description:
          "Automated auditing that validates active statutes against official gazettes (Infoleg for Argentina, CSJ-IIJ for Paraguay), alerting lawyers whenever precedents are superseded.",
      },
      {
        title: "Court calendar and multi-currency billing",
        description:
          "Statutory deadline reminders, retainer tracking, tax obligations, and court fee ledger in both Argentine Pesos and US Dollars.",
      },
    ],
    resultsTitle: "Production operational capabilities",
    resultsMetrics: [
      {
        value: "2",
        unit: "jurisdictions",
        label: "Argentina and Paraguay operating under one shared digital system without friction",
      },
      {
        value: "AI",
        unit: "statute assistant",
        label: "diffing repealed versus active legislation with instant amendment alerts",
      },
      {
        value: "2",
        unit: "official gazettes",
        label: "continuous background source synchronization with Infoleg and CSJ-IIJ",
      },
      {
        value: "100%",
        unit: "traceability",
        label: "financial ledger tracking retainers, billable disbursements, and case fees",
      },
    ],
  },
  {
    id: "sistema-pediatrico",
    imageKey: "sistema-pediatrico",
    slug: "sistema-clinica-pediatrica",
    title: "PAPERLESS RECORDS AND BOOKINGS, HEALTHCARE-LAW COMPLIANT",
    metaTitle: "Pediatric clinic management system",
    client: "PEDIATRICCARE // PEDIATRIC CLINIC",
    plazo: "[COMPLETAR: semanas]",
    location: "Pueblo Esther, Santa Fe",
    category: "HEALTHCARE & ERP",
    year: "2025",
    description:
      "Compliant Electronic Health Records (EHR), intelligent scheduling agenda, real-time clinical dashboard, and digital PDF prescription generation.",
    metrics: ["+85% CONSULTATION SPEED", "0 MISPLACED RECORDS"],
    tags: ["NEXT.JS", "NESTJS", "POSTGRESQL", "PRISMA", "TAILWIND CSS", "PDF GENERATION"],
    fullOverview:
      "Full digitization of outpatient medical workflows, bridging front-desk reception, doctor consultation rooms, and families within a secure, confidential environment.",
    challengeTitle: "Medical records, booking, and privacy cannot be patched after launch",
    challenge:
      "Physical paper charts prone to loss or misplacement, prolonged delays retrieving historical patient records during consultations, and duplicated appointment slots causing waiting room friction.",
    contrastRows: [
      {
        before: "Paper charts and clinical records with zero statutory audit compliance",
        after: "Immutable append-only audit trail and soft-deletes conforming to healthcare law",
      },
      {
        before: "Appointments booked only via phone calls during narrow administrative hours",
        after: "Parents book through the family portal; the clinic confirms in the panel.",
      },
      {
        before: "Clinic physical address and sensitive patient details publicly exposed",
        after: "Exact location and clinical records unlocked exclusively to authenticated families",
      },
    ],
    solutionTitle: "Records, bookings and a portal for families.",
    solution:
      "System with fast patient lookup, growth charts and signed PDF orders.",
    solutionFeatures: [
      {
        title: "Statutory EHR compliance",
        description:
          "Immutable audit logs record every read and write. No medical entry is physically destroyed, ensuring rigorous clinical liability adherence.",
      },
      {
        title: "Online booking",
        description:
          "Families browse real openings and request appointments; reception confirms and the calendar updates right away.",
      },
      {
        title: "Three portals, one system",
        description:
          "Three purpose-built interfaces powered by one API: physician examination room, reception desk management, and self-service family portal.",
      },
      {
        title: "Digital PDF prescriptions and orders",
        description:
          "Prescriptions and orders generated as signed PDFs and sent by email or WhatsApp.",
      },
    ],
    resultsTitle: "Delivered clinical benchmark",
    resultsMetrics: [
      {
        value: "3",
        unit: "portals",
        label: "physician dashboard, patient portal, and administrative desk on a unified API",
      },
      {
        value: "5",
        unit: "access roles",
        label: "granular authorization safeguarding medical privacy and patient privilege",
      },
      {
        value: "Law 26.529",
        unit: "compliance",
        label: "append-only audit trails embedded directly in database constraints",
      },
      {
        value: "100%",
        unit: "paperless",
        label: "prescriptions, treatment plans, and developmental charts generated digitally",
      },
    ],
  },
  {
    id: "crm-concesionaria",
    imageKey: "crm-concesionaria",
    slug: "crm-concesionaria-rosario",
    title: "FOUR INQUIRY CHANNELS IN ONE CRM",
    metaTitle: "Dealership CRM",
    client: "AUTOLEADS // OFFICIAL DEALERSHIP",
    plazo: "[COMPLETAR: semanas]",
    location: "Rosario, Santa Fe",
    category: "SALES CRM",
    year: "2025",
    description:
      "Centralization of inbound leads from WhatsApp, Instagram, Facebook, and Mercado Libre into one unified pipeline with sales rep assignment and conversion metrics.",
    metrics: ["4 CENTRALIZED CHANNELS", "+40% CONTACT RATE", "ZERO FORGOTTEN LEADS"],
    tags: ["REACT", "VITE", "PRIMEREACT", ".NET 9", "DAPPER", "POSTGRESQL", "DOCKER"],
    fullOverview:
      "Commercial sales pipeline developed for automotive dealerships processing hundreds of digital inquiries each week.",
    challengeTitle: "A spreadsheet can't keep up with four channels and several reps.",
    challenge:
      "Sales reps tracking leads on individual spreadsheets, prospects waiting days without replies, and zero visibility into which ad campaigns were generating closed deals.",
    contrastRows: [
      {
        before: "Inbound inquiries entered manually into fragmented, conflicting spreadsheets",
        after: "Unified database capturing channel, timestamp, rep, and requested vehicle model",
      },
      {
        before: "Sales follow-up dependent on each rep's personal memory and WhatsApp chat",
        after: "Automated rep assignment and strict audit trail for every sales touchpoint",
      },
      {
        before: "Painstaking manual filtering by phone or vehicle make across spreadsheet rows",
        after: "Instant indexed search by make/model, customer name, and phone number",
      },
    ],
    solutionTitle: "CRM with all inquiries in one place and a rep for each one.",
    solution:
      "Custom CRM with real-time webhooks and APIs, make/model filtering, equitable round-robin lead distribution, and live pipeline analytics exportable in seconds.",
    solutionFeatures: [
      {
        title: "All inquiries in one place",
        description:
          "Automatic webhook ingestion from WhatsApp, Meta ads (Instagram/Facebook), and Mercado Libre into a unified real-time pipeline.",
      },
      {
        title: "Instant vehicle and lead search",
        description:
          "High-performance indexed filtering by make, vehicle trim, financing interest, or customer phone for immediate outbound calling.",
      },
      {
        title: "Accountable sales rep routing",
        description:
          "Equitable round-robin distribution prevents rep friction and guarantees lead response times under 15 minutes.",
      },
      {
        title: "Trade-in and financing appraisals",
        description:
          "Structured fields capture used vehicle trade-in appraisals and down payment financing simulations directly inside the lead profile.",
      },
    ],
    resultsTitle: "Commercial performance gains",
    resultsMetrics: [
      {
        value: "4",
        unit: "channels",
        label: "WhatsApp, Instagram, Facebook, and Mercado Libre synced into one CRM",
      },
      {
        value: "+40%",
        unit: "first contact speed",
        label: "increase in rapid outreach velocity compared to competitors",
      },
      {
        value: "1",
        unit: "rep per lead",
        label: "single owner per opportunity with call logs and deal stage history",
      },
      {
        value: "0",
        unit: "lost leads",
        label: "no more inquiries lost in personal chats",
      },
    ],
  },
  {
    id: "landing-limpieza",
    imageKey: "landing-limpieza",
    slug: "landing-empresa-limpieza",
    title: "A WEBSITE THAT BRINGS IN QUALIFIED INQUIRIES",
    metaTitle: "Cleaning company landing page",
    client: "AZ SERVICIOS WEBSITE",
    plazo: "1 to 2 weeks",
    location: "Rosario, Santa Fe",
    liveUrl: {
      href: "https://azserviciosdelimpieza.com",
      label: "azserviciosdelimpieza.com",
    },
    category: "CORPORATE LANDING",
    year: "2026",
    description:
      "Corporate site with insured staff, GPS supervision, a quote form and a link to the internal ERP.",
    metrics: ["+120% QUALIFIED LEADS", "LOADS IN UNDER 0.6 S"],
    tags: ["ASTRO 7", "TYPESCRIPT", "TAILWIND CSS V4", "VERCEL EDGE", "STRUCTURED SEO"],
    fullOverview:
      "Fast site with a quote form that sends qualified inquiries to sales.",
    challengeTitle: "Good operation, outdated website.",
    challenge:
      "Outdated legacy website failing to convey the formal corporate compliance and satellite supervision that set the company apart from informal competitors.",
    contrastRows: [
      {
        before: "Professional commercial operation with an outdated, uninformative website",
        after: "Clear corporate site: what they do and why clients choose them.",
      },
      {
        before: "Unqualified inbound messages lacking facility square footage or service scope",
        after: "4-step interactive estimator delivering pre-qualified, actionable proposals",
      },
      {
        before: "Customer portal, staff login, and API running on fragmented separate domains",
        after: "Single unified corporate domain with Edge proxy routing into internal ERP",
      },
    ],
    solutionTitle: "Static site with a 4-step quote form.",
    solution:
      "Built in Astro and Tailwind v4, with a 4-step quote form and one domain for everything.",
    solutionFeatures: [
      {
        title: "Value proposition-driven conversion",
        description:
          "Sections spotlight key enterprise differentiators: full worker's compensation insurance, GPS check-in verification, and specialized medical/corporate facility coverage.",
      },
      {
        title: "4-step qualified quote estimator",
        description:
          "Prospects select facility type, estimated square meters, and shift frequency before submitting, pre-qualifying leads for sales follow-up.",
      },
      {
        title: "One domain for site and system",
        description:
          "The apex domain hosts public marketing pages, while edge proxies route employee portals and internal API requests without subdomains.",
      },
      {
        title: "Fast loading and local SEO",
        description:
          "TBT 0 ms, Google structured data and load times under 0.6 s.",
      },
    ],
    resultsTitle: "Live speed and conversion results",
    resultsMetrics: [
      {
        value: "1",
        unit: "unified domain",
        label: "public site, employee check-in portal, and internal API on one brand address",
      },
      {
        value: "100/100",
        unit: "Lighthouse",
        label: "strong scores across Performance, Accessibility, Best Practices, and SEO",
      },
      {
        value: "< 0.6s",
        unit: "LCP",
        label: "static delivery on a CDN, so it loads fast on mobile.",
      },
      {
        value: "+120%",
        unit: "conversion",
        label: "more quote requests ready to send",
      },
    ],
  },
  {
    id: "landing-pediatrica",
    imageKey: "landing-pediatrica",
    slug: "landing-clinica-pediatrica",
    title: "BOOKINGS FROM THE PHONE, NO WAITING",
    metaTitle: "Pediatric clinic landing page",
    client: "PEDIATRIC PORTAL // PEDIATRIC CLINIC",
    plazo: "1 to 2 weeks",
    location: "Pueblo Esther, Santa Fe",
    liveUrl: {
      href: "https://dramartinangelio.com",
      label: "dramartinangelio.com",
    },
    category: "HEALTHCARE WEB",
    year: "2025",
    description:
      "Public-facing portal showcasing pediatric specialties, medical team credentials, and an intuitive family-friendly booking workflow.",
    metrics: ["+150% MOBILE APPOINTMENTS", "100% ACCESSIBLE"],
    tags: ["ASTRO", "REACT", "TAILWIND CSS", "VIEW TRANSITIONS", "A11Y"],
    fullOverview:
      "Public portal with specialties, doctor bios and booking that works on mobile.",
    challengeTitle: "New clinic: online from day one, address kept private.",
    challenge:
      "A brand new pediatric practice needing to channel patient appointments from day one without jamming reception lines, while protecting exact physical location for minor safety.",
    contrastRows: [
      {
        before: "Appointment booking reliant on phone calls during restricted morning desk hours",
        after: "24/7 online scheduling landing straight into the clinic's confirmation queue",
      },
      {
        before: "Clinic physical street address exposed publicly across social media",
        after: "General town displayed publicly; exact address unlocked only to booked families",
      },
      {
        before: "Medical guidance fragmented across social posts and pamphlets",
        after: "Guided interactive walkthrough across all five developmental childhood stages",
      },
    ],
    solutionTitle: "Static web presence with interactive milestones and booking bridge",
    solution:
      "Public portal with specialties, doctor bios and booking that works on mobile.",
    solutionFeatures: [
      {
        title: "Medical authority and trust",
        description:
          "Profiles the pediatrician's board certifications, clinical philosophy, and dedication to continuous care from preconception through adolescence.",
      },
      {
        title: "Interactive developmental milestones",
        description:
          "Five care stages shown on a page that works on phones and desktops.",
      },
      {
        title: "3-step booking",
        description:
          "Every page leads to the booking form; confirmation arrives by WhatsApp or email.",
      },
      {
        title: "Privacy by design",
        description:
          "The public website publishes the locality; precise clinic directions are dispatched upon appointment approval.",
      },
    ],
    resultsTitle: "Production milestones",
    resultsMetrics: [
      {
        value: "0ms",
        unit: "TBT",
        label: "no blocking scripts or heavy JavaScript.",
      },
      {
        value: "+150%",
        unit: "mobile bookings",
        label: "parents booking visits outside traditional business telephone hours",
      },
      {
        value: "5",
        unit: "care stages",
        label: "interactive guidance reassuring parents through every developmental phase",
      },
      {
        value: "100%",
        unit: "accessible",
        label: "WCAG AAA color contrast and comprehensive keyboard-friendly navigation",
      },
    ],
  },
];

// EN manifesto mirror: macro-speed philosophy in 6 principles.
const enManifesto: ManifestoItem[] = [
  {
    number: "01",
    title: "THE MONEY LOVES SPEED (AND SO DOES YOUR BUSINESS)",
    description:
      "Every month you keep operating in spreadsheets costs you money and hours. We don't run 6-month projects: we ship systems to production in 3 to 6 weeks.",
  },
  {
    number: "02",
    title: "REAL SPEED DEMANDS QUALITY AND SECURITY",
    description:
      "Fast but insecure AI-generated code slows you down two months in with rework. We build fast with role permissions and change history.",
  },
  {
    number: "03",
    title: "YOU SEE IT FIRST, THEN YOU SIGN",
    description:
      "You see it running before you pay: a prototype with your business logic.",
  },
  {
    number: "04",
    title: "VISIBLE WEEKLY DELIVERIES",
    description:
      "No disappearing until the final day. Every Friday you see the system advancing live, and we adjust course within 24 hours.",
  },
  {
    number: "05",
    title: "DELIVERY DATE AND GUARANTEE IN THE CONTRACT",
    description:
      "Closed price from day one and a signed launch date. If a bug appears after going to production, we fix it for free.",
  },
  {
    number: "06",
    title: "THE CODE AND YOUR DATA ARE 100% YOURS",
    description:
      "No eternal licenses, no vendor lock-in. We hand over the repository and documentation, and we train your team if you want to run it yourself.",
  },
];

// EN home: why-deftcode comparison (mirror of the ES matrix).
const enComparison: ComparisonContent = {
  eyebrow: "// WHY DEFTCODE®?",
  title: "NO AI-GENERATED PATCHES, NO GENERIC SUBSCRIPTION APPS.",
  intro:
    "Today you have two expensive shortcuts: unsupervised AI-built apps that break with the first real client, or generic subscription tools that force your business to bend around them.",
  axes: ["KICKOFF & TIMELINE", "WHO BUILDS", "SECURITY & SCALE", "PRICE & RISK"],
  switchLabel: "COMPARE AGAINST:",
  columns: [
    {
      type: "competitor-ai",
      title: "THE AI MYTH",
      subtitle: "Asking a relative or building it yourself with AI: fast on day 1, a headache by day 30",
      points: [
        "A nice prototype in 2 days with AI, but without a solid foundation to hold up in real production.",
        "A relative or you writing prompts without engineering judgment: nobody designs the architecture as your business grows.",
        "Client data and prices exposed with no role control; the moment you connect invoicing, WhatsApp, or real rules, it breaks.",
        "It looks free at first, but you end up paying double for an engineer to rewrite it from scratch.",
      ],
    },
    {
      type: "competitor-saas",
      title: "GENERIC SUBSCRIPTION APP",
      subtitle: "You pay every month for a standard tool and your business has to adapt to it",
      points: [
        "You sign up today, then spend weeks building Excel workarounds because it doesn't fit how your company works.",
        "Nobody builds for your operation: if you need a key feature, you're stuck waiting in a support ticket queue.",
        "Your data lives inside their closed platform; integrating invoicing, WhatsApp, or custom rules is limited or impossible.",
        "Endless monthly rent per user; if you stop paying or they raise the tier, you lose control.",
      ],
    },
    {
      type: "deftcode",
      title: "THE DEFTCODE® METHOD",
      subtitle: "Built fast, built to run safely.",
      points: [
        "Diagnosis in 48 h, a free working prototype before signing, and delivery in 3 to 6 weeks.",
        "We use AI to move faster, but engineers design the architecture and build directly with you.",
        "Real security: role-based permissions, change history, data privacy compliance, and integrations with your operation.",
        "Closed price and a signed launch date in the contract before we start.",
      ],
    },
  ],
  ctaLabel: "See my free prototype",
  ctaHref: "/en/contact/#formulario",
};

// EN home: 3-step diagnostic (§3.6).
const enHowWeWork: ProcessContent = {
  eyebrow: "// HOW DO WE START?",
  title: "YOUR FREE DIAGNOSIS, STEP BY STEP",
  intro: "We only ask for 4 details. Three steps, no commitment.",
  steps: [
    {
      step: "01",
      title: "1-HOUR INTERVIEW",
      description:
        "At your company or on a video call. You tell us how you work today and what costs you time or money. You talk to whoever writes the code afterwards.",
    },
    {
      step: "02",
      title: "REPORT IN 48 HOURS",
      description:
        "We tell you which processes cost you money, how much you would save, and which system fits. It's yours even if we never work together.",
    },
    {
      step: "03",
      title: "FREE PROTOTYPE",
      description:
        "We build a functional mockup of your system so you can see it before signing. If it doesn't convince you, you pay nothing.",
    },
  ],
  ctaLabel: "Get my free diagnosis",
  ctaHref: "/en/contact/#formulario",
};

// EN /about: interactive guarantees & stage support fan.
const enStageFan: StageFanContent = {
  eyebrow: "// GUARANTEES & SUPPORT",
  title: "WE'RE WITH YOU AT EVERY STAGE, WITH WRITTEN GUARANTEES.",
  intro:
    "We don't disappear after delivery: the same team that writes the code walks your system through every stage with every guarantee in the contract.",
  ctaLabel: "GET MY DIAGNOSIS",
  ctaHref: "/en/contact/#formulario",
  sectionAriaLabel: "Guarantees and support at every stage of the project",
  prevAriaLabel: "Previous stages",
  nextAriaLabel: "Next stages",
  stages: [
    {
      badge: "STEP 01",
      title: "DIAGNOSIS",
      description:
        "1-hour interview + 48 h report. We understand your business and tell you where money leaks.",
    },
    {
      badge: "STEP 02",
      title: "FREE PROTOTYPE",
      description:
        "You see a working mockup with your data before signing. If you don't like it, you don't pay.",
    },
    {
      badge: "GUARANTEE",
      title: "CLOSED PRICE",
      description:
        "Fixed budget from day one: an upfront deposit to start and the balance on validated production delivery.",
    },
    {
      badge: "STEP 03",
      title: "DEVELOPMENT",
      description:
        "Weekly visible progress on a test environment. You weigh in while it gets built.",
    },
    {
      badge: "STEP 04",
      title: "LAUNCH",
      description:
        "Production with documentation and training for your team, on the exact date written in the contract.",
    },
    {
      badge: "GUARANTEE",
      title: "FREE BUG FIXES",
      description:
        "If a bug appears after launch, we fix it for free. Plus, the code is 100% yours.",
    },
    {
      badge: "STEP 05",
      title: "SUPPORT",
      description:
        "Monthly maintenance with development hours for whatever comes after launch.",
    },
  ],
};

const enTeam: TeamMember[] = [
  {
    name: "AGUSTÍN ANGELINI",
    role: "FULL-STACK DEVELOPER",
    bio: "Full-stack developer with a focus on frontend and AI integrations. I like software that is fast, simple, and easy to use.",
    github: "https://github.com/angelini-agus",
    linkedin: "https://www.linkedin.com/in/agustin-angelini/",
  },
  {
    name: "FRANCO CUSCIANNA",
    role: "FULL-STACK DEVELOPER",
    bio: "Full-stack developer with a focus on backend and systems architecture. I like software that is clear, secure, and easy to maintain.",
    github: "https://github.com/francocus",
    linkedin: "https://www.linkedin.com/in/francocus/",
  },
];

const enFaqList: FaqItem[] = [
  {
    question: "How much does it cost?",
    answer:
      "A landing page, from USD 200. A custom CRM or ERP, between USD 1,000 and 2,000 depending on scope. After the diagnosis you receive a closed quote.",
  },
  {
    question: "Is the diagnosis really free? What's the catch?",
    answer:
      "There is no catch. We would rather earn your trust before you spend a peso. You see what we find and what fits, and you decide. The report is yours even if you choose someone else.",
  },
  {
    // EN mirror of the AI objection FAQ.
    question: "Why hire you when AI tools can build apps fast today?",
    answer:
      "We use AI every day to speed up development ourselves. The difference is that AI alone generates fragile code: without architecture, permission control and security, it crashes, duplicates data or exposes sensitive client and billing information within months. With us you get the speed of AI with the guarantee of two engineers who sign off on the result.",
  },
  {
    question: "How long does it take?",
    answer:
      "Landing pages in 1 to 2 weeks. Custom systems in 3 to 6 weeks, with visible progress from the first days.",
  },
  {
    question: "How do I know you'll meet the deadline if you're a new company?",
    answer:
      "You don't depend on our word: the launch date and the weekly deliveries are in the contract before we start. To date we have never missed a deadline.",
  },
  {
    question: "What if the system doesn't fit how I work?",
    answer:
      "That's why we build the prototype first: you test it before signing. After launch, monthly maintenance includes development hours for changes.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We stay available. If we find a bug, we tell you before you notice it. If you find it, you write to us and we fix it at no charge.",
  },
  {
    question: "Does the website include SEO?",
    answer:
      "Every landing ships with technical SEO: social tags, structured data, sitemap and mobile load in under 2 seconds. If you want to keep ranking and add Meta Ads, there's a monthly plan.",
  },
  {
    question: "Is the code mine?",
    answer:
      "Yes, 100%. You can contract maintenance with us or we train your team to be self-sufficient.",
  },
  {
    question: "How does payment work?",
    answer:
      "Closed quote. An advance payment at kickoff and the balance against a validated production delivery.",
  },
];

// Same real quote for both locales (see note above).
const enClientQuote = {
  eyebrow: "// TESTIMONIAL",
  text: "Antes perdíamos horas llenando planillas a mano para saber quién había trabajado qué día en cada edificio, y encima las quejas por inasistencias eran un dolor de cabeza semana a semana. Con DEFTCODE® ahora todo se carga solo, y una tarea que antes le consumía gran parte de su jornada a un empleado, hoy se resuelve de forma automática. Para mí fue de las mejores decisiones que tomé en la empresa, ya que dejé de lidiar con problemas cotidianos y puse mi foco en hacer crecer el negocio.",
  author: "PAOLA ZORILA",
  source: "AZ SERVICIOS DE LIMPIEZA, ROSARIO",
  highlight: "se resuelve de forma automática",
};

const enCtaContent: CtaContent = {
  kicker: "// START TODAY",
  heading: "FIND OUT WHAT YOUR SPREADSHEETS COST YOU TODAY.",
  // EN mirror, widest line calibrated in global.css (7.034em).
  headingLines: ["SEE IT FIRST.", "SIGN AFTER."],
  subheading: "1-hour interview, report in 48 h and a free prototype. No commitment.",
  buttonLabel: "GET MY FREE DIAGNOSIS",
  buttonHref: "/en/contact/#formulario",
  emailLabel: "contacto@deftcode.com.ar",
};

const enForWho = {
  eyebrow: "// IS IT FOR YOU?",
  title: "WE DON'T WORK WITH JUST ANYONE.",
  yesLabel: "YES, IT'S FOR YOU IF",
  yesItems: [
    "Your processes are clear and today they live in spreadsheets.",
    "You want a custom system or a landing that converts, not a generic template.",
    "You want to see your system before signing, with a closed price and the date in the contract.",
  ],
  noLabel: "IT'S NOT FOR YOU IF",
  noItems: [
    "You are hunting for the lowest price regardless of the outcome.",
    "You want something just pretty, with no metrics or business goals.",
    "You would rather hand it off and disappear: without your input, no system reflects how you really work.",
  ],
  closingText: "If you saw yourself in the second card, book your free diagnosis.",
  ctaLabel: "Get my free diagnosis",
  ctaHref: "/en/contact/#formulario",
};

// ==========================================
// HOME PROBLEM SEGMENTATION (§3.4)
// ==========================================

const enProblems: ProblemsContent = {
  eyebrow: "// CHECK WHAT FITS",
  title: "DOES ANY OF THIS SOUND LIKE YOU?",
  intro: "If you check one, the diagnosis is for you.",
  cards: [
    {
      key: "planillas",
      title: "EXCEL IS NOT ENOUGH ANYMORE",
      description:
        "Spreadsheets only one person understands, duplicated data and mistakes that cost money. We unify it all in one custom-built system.",
      buttonLabel: "Get out of the spreadsheets",
      buttonHref: "/en/contact/?problema=planillas#formulario",
    },
    {
      key: "consultas",
      title: "YOU LOSE INQUIRIES BETWEEN WHATSAPP, INSTAGRAM AND EMAIL",
      description:
        "We gather them in a CRM with per-rep assignment. At one dealership we centralized 4 channels and not a single lead was forgotten.",
      buttonLabel: "Sort out my inquiries",
      buttonHref: "/en/contact/?problema=consultas#formulario",
    },
    {
      key: "sistemas",
      title: "ONE SYSTEM FOR ONE THING, AN EXCEL FOR ANOTHER AND WHATSAPP FOR THE THIRD",
      description: "We replace that puzzle with one custom-built system.",
      buttonLabel: "I want one system",
      buttonHref: "/en/contact/?problema=sistemas#formulario",
    },
    {
      key: "web",
      title: "YOUR WEBSITE DOESN'T BRING YOU CLIENTS",
      description: "Landing page with SEO and Meta ads, with a monthly report.",
      buttonLabel: "I want more inquiries",
      buttonHref: "/en/contact/?problema=web#formulario",
    },
  ],
  closingText: "Every problem has a solution and they all start the same way: with a free diagnosis.",
  counterLabel: "{n}/4 CHECKED",
  ctaLabel: "Get my free diagnosis",
  ctaHref: "/en/contact/#formulario",
};

// ==========================================
// FEATURED CASE & MORE SOFTWARE (§3.3 / §3.7)
// ==========================================

const enFeaturedCase: FeaturedCaseContent = {
  eyebrow: "// A REAL CASE",
  title: "A CLEANING COMPANY IN ROSARIO DROPPED ITS SPREADSHEETS AND NOW SAVES $2.8M ARS PER MONTH.",
  description:
    "They asked for attendance control. We ended up unifying attendance, payroll, taxes and stock for 30+ buildings in one system. Zero absence complaints.",
  stats: [
    "-$2.8M ARS/MO IN PAYROLL",
    "0 ABSENCE COMPLAINTS",
    "30+ BUILDINGS LIVE",
    "100% TRACEABLE",
  ],
  calcCtaLabel: "Calculate what your company would save",
  // TODO: lead magnet calculator pending (ESTRATEGIA-COPY.md §8). Keep the placeholder href.
  calcCtaHref: "#",
  caseCtaLabel: "Explore the full case",
};

// ==========================================
// HOME SERVICES LADDER (§3.5)
// ==========================================

const enServicesHome: ServicesHomeContent = {
  eyebrow: "// WHAT WE DO",
  title: "WHAT WE DO",
  intro: "Everything starts with the diagnosis. We decide what to build after the diagnosis.",
  items: [
    {
      index: "00",
      title: "START HERE: DEFT DIAGNOSIS",
      line: "A 1-hour interview, a 48 h report and a free prototype.",
      buttonLabel: "Book the interview",
      buttonHref: "/en/contact/#formulario",
    },
    {
      index: "01",
      title: "MANAGEMENT SYSTEMS (ERP)",
      line: "Attendance, payroll, stock, invoicing and delivery notes in one place. Between USD 1,000 and 2,000 depending on scope. Ready in 3 to 6 weeks.",
      buttonLabel: "See an ERP working",
      buttonHref: "/en/projects/empresa-limpieza-rosario/",
      slug: "erp-systems",
    },
    {
      index: "02",
      title: "CRM & SALES",
      line: "So no inquiry and no appointment gets lost. Between USD 1,000 and 2,000 depending on scope.",
      buttonLabel: "See a CRM working",
      buttonHref: "/en/projects/crm-concesionaria-rosario/",
      slug: "sales-management-systems",
    },
    {
      index: "03",
      title: "LANDING + SEO + META ADS",
      line: "SEO and ads to bring in inquiries every month. Landing from USD 200, ready in 1 to 2 weeks; SEO and ads on a monthly plan.",
      buttonLabel: "Bring me more inquiries",
      buttonHref: "/en/contact/?problema=web#formulario",
      slug: "landing-pages",
    },
    {
      index: "04",
      title: "AI AUTOMATION",
      line: "So your team stops repeating tasks: WhatsApp, AFIP/ARCA, integrations. Quoted during the diagnosis.",
      buttonLabel: "See what can be automated",
      buttonHref: "/en/projects/gestion-legal-estudio/",
      slug: "ai-automation",
    },
  ],
};

// ==========================================
// PRICING REFERENCE (§3.11)
// ==========================================

const enPricing: PricingContent = {
  eyebrow: "// REFERENCE PRICING",
  title: "HOW MUCH IT COSTS, NO RUNAROUND.",
  intro: "These are the ranges. The closed price is set after the diagnosis.",
  whatHeading: "WHAT",
  priceHeading: "FROM",
  timeframeHeading: "TIMELINE",
  rows: [
    { what: "Landing page", price: "USD 200", timeframe: "1 to 2 weeks" },
    { what: "Custom CRM or ERP", price: "USD 1,000 to 2,000", timeframe: "3 to 6 weeks" },
    { what: "E-commerce", price: "USD 1,500 to 3,000", timeframe: "[COMPLETAR: semanas]" },
    { what: "SEO + Meta Ads (monthly plan)", price: "USD [COMPLETAR] per month", timeframe: "From the first month" },
  ],
  footnote: "An advance payment at kickoff and the balance against a validated production delivery.",
};

// ==========================================
// 4-FIELD DIAGNOSTIC FORM (§7)
// ==========================================

// EN contact form mirror of the ES promise.
const enContactForm: ContactFormContent = {
  nameLabel: "NAME",
  namePlaceholder: "Your name",
  companyLabel: "COMPANY",
  companyPlaceholder: "Your company name",
  emailLabel: "EMAIL",
  emailPlaceholder: "you@company.com",
  phoneLabel: "WHATSAPP",
  phonePlaceholder: "+54 9 341 ...",
  problemSelectedPrefix: "You checked:",
  submitLabel: "Get my diagnosis and free prototype",
  microcopy:
    "We answer today • No commitment • We only use your data to contact you.",
  successTitlePrefix: "Done,",
  successBody:
    "Got it. We message you today on WhatsApp to schedule your 1-hour interview. Meanwhile:",
  successCalcLabel: "Calculate what your spreadsheets cost you today.",
  // TODO: lead magnet calculator pending (ESTRATEGIA-COPY.md §8).
  successCalcHref: "#",
};

// ==========================================
// AD LANDING /diagnostico (§7)
// ==========================================

const enDiagnosticoLanding: DiagnosticoLandingContent = {
  eyebrow: "// DEFT DIAGNOSIS",
  h1: "FIND OUT WHAT YOUR SPREADSHEETS COST YOU TODAY. FREE DIAGNOSIS IN 48 HOURS.",
  subtitle:
    "A 1-hour interview about your business and a report on which processes lose you money and how much you would save. The report is yours even if we never work together.",
  ctaLabel: "Get my free diagnosis",
  proofLine: "A cleaning company in Rosario saves $2.8M ARS per month since it dropped its spreadsheets.",
  receiveEyebrow: "// WHAT YOU GET",
  receiveTitle: "WHAT YOU GET",
  receiveItems: [
    "A one-page report with the 3 processes that cost you the most, in pesos per month.",
    "What to automate first and which system fits (CRM, ERP, landing or AI).",
    "A real price and timeline range for each option.",
    "A free prototype of the most important part, so you see it before signing.",
    "A short video with the findings, to share with your team or partner.",
  ],
  notEyebrow: "// WHAT IT'S NOT",
  notTitle: "WHAT IT'S NOT",
  notItems: [
    "It's not a sales call.",
    "It has no cost and we don't ask for a card.",
    "You don't have to hire us.",
  ],
};

// ==========================================
// BILINGUAL HELPER
// ==========================================

export const getContent = (lang: Lang = "es") => {
  const isEn = lang === "en";
  return {
    siteMeta: isEn ? enSiteMeta : esSiteMeta,
    navLinks: isEn ? enNavLinks : esNavLinks,
    pages: isEn ? enPages : esPages,
    heroContent: isEn ? enHeroContent : esHeroContent,
    marqueeItems: isEn ? enMarqueeItems : esMarqueeItems,
    services: isEn ? enServices : esServices,
    servicesHome: isEn ? enServicesHome : esServicesHome,
    projects: isEn ? enProjects : esProjects,
    manifesto: isEn ? enManifesto : esManifesto,
    comparison: isEn ? enComparison : esComparison,
    howWeWork: isEn ? enHowWeWork : esHowWeWork,
    stageFan: isEn ? enStageFan : esStageFan,
    team: isEn ? enTeam : esTeam,
    faqList: isEn ? enFaqList : esFaqList,
    forWho: isEn ? enForWho : esForWho,
    problems: isEn ? enProblems : esProblems,
    featuredCase: isEn ? enFeaturedCase : esFeaturedCase,
    pricing: isEn ? enPricing : esPricing,
    contactForm: isEn ? enContactForm : esContactForm,
    diagnosticoLanding: isEn ? enDiagnosticoLanding : esDiagnosticoLanding,
    socialLinks: esSocialLinks,
    clientQuote: isEn ? enClientQuote : esClientQuote,
    ctaContent: isEn ? enCtaContent : esCtaContent,
  };
};

// Footer socials: only the two live profiles. GITHUB moves to the team
// section (nosotros) once per-member URLs exist; X was retired.
const esSocialLinks: SocialLink[] = [
  { platform: "linkedin", label: "LINKEDIN", href: "https://www.linkedin.com/company/deftcode-ar/" },
  { platform: "instagram", label: "INSTAGRAM", href: "https://www.instagram.com/deftcode.ar/" },
];

// Backwards-compatible default exports (Spanish default)
export const siteMeta = esSiteMeta;
export const navLinks = esNavLinks;
export const pages = esPages;
export const heroContent = esHeroContent;
export const marqueeItems = esMarqueeItems;
export const services = esServices;
export const servicesHome = esServicesHome;
export const projects = esProjects;
export const manifesto = esManifesto;
export const comparison = esComparison;
export const howWeWork = esHowWeWork;
export const stageFan = esStageFan;
export const team = esTeam;
export const faqList = esFaqList;
export const forWho = esForWho;
export const problems = esProblems;
export const featuredCase = esFeaturedCase;
export const pricing = esPricing;
export const contactForm = esContactForm;
export const diagnosticoLanding = esDiagnosticoLanding;
export const socialLinks = esSocialLinks;
export const ctaContent = esCtaContent;
export const clientQuote = esClientQuote;
