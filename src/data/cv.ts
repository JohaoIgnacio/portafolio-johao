/** Contenido del CV. Los textos y cifras salen de public/cv-johao-ignacio-bernal.pdf. */

/** `queda` es el porcentaje que representa el valor nuevo frente al anterior. */
export const antesAhora = [
  { que: "Responder a un lead nuevo", antes: "7,2 días", ahora: "0,66 días", queda: 9.2, donde: "CRM Odoo 19 en producción" },
  { que: "Gestión manual diaria", antes: "6 horas", ahora: "menos de 45 min", queda: 12.5, donde: "Ventas, inventario y logística en un panel" },
  { que: "Consultar un acta del registro civil", antes: "hasta 6 horas", ahora: "menos de 5 min", queda: 1.4, donde: "Municipalidad de Reque" },
  { que: "Reglas de automatización del CRM", antes: "17 reglas", ahora: "1 regla", queda: 5.9, donde: "Nuevo modelo de etapas" },
];

export const cifras = [
  ["5 años", "de experiencia profesional construyendo productos en producción"],
  ["10 personas", "en el equipo de TI que formé y lideré, con code reviews y mentoría"],
  ["−60 %", "en costos operativos y 0 errores de stock al integrar 3 sistemas"],
  ["50+ usuarios", "en un CRM hecho desde cero que acortó 35 % el ciclo lead-to-contract"],
];

export interface Puesto {
  empresa: string;
  cargo: string;
  fechas: string;
  lugar: string;
  puntos: [string, string][];
  stack?: string[];
}

export const experiencia: Puesto[] = [
  {
    empresa: "Condominios Villacasa · Zenova Medic · Advelocity",
    cargo: "Jefe de TI",
    fechas: "May 2026 – Nov 2026",
    lugar: "Chiclayo, Perú",
    puntos: [
      ["Ownership end-to-end", "Rediseñé el CRM Odoo 19 Enterprise en producción, desde entender el problema con el área comercial hasta monitorear la solución: motor de SLA y reasignación automática, −91 % en el tiempo de respuesta a leads y cero días de operación detenida."],
      ["Simple y mantenible", "Rediseñé el modelo de etapas y consolidé 17 reglas de automatización en una. Implanté gobierno de datos (deduplicación, catálogos maestros, procesos programados verificados) y corregí defectos estructurales de permisos."],
      ["Datos e integraciones", "Construí cinco tableros ejecutivos y la atribución de campañas pagadas hasta el cierre de venta, consumiendo APIs REST (WhatsApp Business API) con Python, PostgreSQL y n8n."],
      ["Liderazgo y code reviews", "Formé un equipo de 10 personas. Definí prioridades técnicas y estándares de código, trabajé con Git y Pull Requests, conduje los code reviews y colaboré con las áreas de negocio de tres empresas."],
    ],
    stack: ["Odoo 19 (Python)", "Ruby on Rails", "PostgreSQL", "MySQL", "APIs REST", "n8n", "Docker", "Kubernetes", "CI/CD"],
  },
  {
    empresa: "Mantaro Systems SAC",
    cargo: "Cofundador y Gerente de Proyectos",
    fechas: "2022 – Nov 2026",
    lugar: "Chiclayo, Perú",
    puntos: [
      ["Decisiones técnicas", "Lideré la arquitectura de solución y el equipo técnico en proyectos de ERP, datos e infraestructura para clientes públicos y privados, desde el alcance hasta el despliegue."],
      ["Escalabilidad", "Diseñé una plataforma multicliente: cada cliente recibía su base de datos PostgreSQL, su servicio y su subdominio con TLS, aprovisionados de forma automática con Docker."],
      ["Eventos y APIs con TDD", "Programé un servicio en Python/FastAPI que procesa por webhooks los eventos de WhatsApp, Messenger, Instagram y Meta Lead Ads: registra cada conversación, califica al lead con un LLM con tool calling y lo crea en Odoo vía API. 17 pruebas automatizadas."],
      ["Módulo propio de Odoo 19", "Scoring de leads, API de alta y registro de mensajes, derivación a un humano con actividad asignada, pausa del bot y retención de datos con tareas programadas. 15 pruebas automatizadas."],
      ["Impacto en la operación", "Integré 3 sistemas desconectados (ventas, inventario y logística) en un panel único: la gestión manual diaria bajó de 6 horas a menos de 45 minutos, con −60 % en costos operativos y 0 errores de stock."],
      ["IA aplicada al producto", "Construí un ERP para licitaciones públicas que lee los términos de referencia con un LLM, prepara la cotización y da seguimiento por WhatsApp."],
      ["Seguridad y operación", "Operé la infraestructura en Linux con Docker, proxy inverso con TLS, backups diarios automatizados y servidor de correo propio con SPF, DKIM y DMARC."],
      ["Financiamiento", "Obtuve el fondo semilla Reactiva Cultura (USD 5 000, Embajada de EE. UU. en Perú) y llevé a Fase 2 una propuesta de USD 150 000 en el Programa de Desarrollo de Ciudades (CDP)."],
    ],
    stack: ["Python (FastAPI)", "Odoo 19", "Ruby on Rails", "PostgreSQL", "MySQL", "Webhooks", "Docker", "Kubernetes", "CI/CD", "AWS", "LLM"],
  },
  {
    empresa: "Municipalidad Distrital de Reque",
    cargo: "Desarrollador Full Stack y Administrador de Infraestructura",
    fechas: "Ene 2024 – Dic 2024",
    lugar: "Reque, Chiclayo, Perú",
    puntos: [
      ["Producto end-to-end con MVC", "Desarrollé el sistema de registro civil con Java/Spring Boot, API REST y React, y digitalicé con OCR más del 90 % del archivo histórico con verificación humana por muestreo. Las consultas pasaron de 2–6 horas a menos de 5 minutos."],
      ["Calidad y trazabilidad", "Automaticé cinco procesos institucionales, entre ellos el cruce de padrones y la detección de duplicados en programas sociales, con revisión humana y registro para auditoría. 25 % menos errores de captura manual."],
      ["Disponibilidad", "Desplegué una red de 40 nodos con firewall perimetral y VPN (MikroTik) y la estación de servidor (Windows Server, RAID 1, UPS): 99,9 % de disponibilidad y cero incidentes de seguridad en 12 meses."],
    ],
    stack: ["Java (Spring Boot)", "React", "Ruby on Rails", "PostgreSQL", "MySQL", "APIs REST", "Docker", "Kubernetes", "CI/CD", "OCR"],
  },
  {
    empresa: "Freelance",
    cargo: "Desarrollador independiente en Fiverr, Workana y otras plataformas",
    fechas: "2018 – 2021",
    lugar: "Remoto, en español e inglés",
    puntos: [
      ["Más de 80 clientes", "Aprendí a programar por mi cuenta desde los 15 años. Hice proyectos para empresas como Avianca y Transportes Chiclayo, entidades públicas y empresas pesqueras de EE. UU.: aplicaciones web full stack, APIs REST, tiendas online, sistemas de gestión e integraciones."],
      ["Mi escuela", "Aprendí construyendo, rompiendo cosas y respondiendo a clientes reales, siempre con Git y entregando de punta a punta."],
    ],
  },
];

export const investigacion: Puesto[] = [
  {
    empresa: "Biorrefinería Ventanilla",
    cargo: "Project Manager e Investigador Residente",
    fechas: "2026 – Presente",
    lugar: "Proyecto de investigación · Perú",
    puntos: [
      ["Gestión", "Planifico el cronograma, coordino al equipo y doy seguimiento a entregables y riesgos."],
      ["Análisis técnico y financiero", "Levanto la información técnica que sustenta las decisiones y evalúo costos y viabilidad económica."],
      ["Datos y visión por computadora", "Gestiono la data interna y desarrollo soluciones de visión por computadora con cámaras."],
      ["Relaciones y operación", "Represento el proyecto ante aliados e instituciones y doy soporte de TI e infraestructura."],
    ],
  },
  {
    empresa: "Universidad Tecnológica del Perú",
    cargo: "Asistente de Investigación en IA y Sistemas",
    fechas: "Abr 2025 – Dic 2025",
    lugar: "Proyecto I+D P-2025-LIM-20 · Chiclayo, Perú",
    puntos: [
      ["Machine learning en producto", "Construí el sistema de gestión con aprendizaje automático para la producción de compost: +15 % de eficiencia en el ciclo de compostaje."],
      ["Decisiones con datos", "Desarrollé modelos de optimización de cadena de suministro (Python, scikit-learn) con una reducción simulada de 22 % en costos logísticos."],
    ],
  },
];

export const proyectosNuevos = [
  {
    titulo: "ERP Odoo para una inmobiliaria",
    meta: "2026 · 12 semanas en 3 fases",
    texto: "CRM, ventas, facturación electrónica y contabilidad peruana (IGV, detracciones), con hasta 8 flujos automáticos: Meta Lead Ads, asignación de leads y cobranza por correo y WhatsApp. Migración con plantillas validadas.",
    stack: "Odoo · WhatsApp · Meta Lead Ads",
  },
  {
    titulo: "Plataforma de marketing automatizado",
    meta: "Mantaro Systems · 16 pruebas automatizadas",
    texto: "Redacción con IA, un verificador de afirmaciones que bloquea la aprobación, generación de imágenes y video por API, aprobación humana y calendario. Autenticación con scrypt, 2FA TOTP y sesiones seguras.",
    stack: "FastAPI · SQLite · JavaScript",
  },
];

export const usoIA = [
  ["Para desarrollar", "Uso Claude Code, ChatGPT y GitHub Copilot para explorar código desconocido, escribir primero las pruebas y revisar cambios antes del Pull Request."],
  ["Dentro del producto", "Integro LLM con tool calling y RAG con citas para calificar leads, leer documentos y responder a clientes."],
  ["Con criterio", "La IA propone; las pruebas, el code review y la revisión humana deciden qué entra a producción. En flujos sensibles dejo un humano en el circuito y un registro auditable."],
];

export const habilidades = [
  ["Desarrollo y datos", "Ruby on Rails, Java (Spring Boot), Python (FastAPI, Odoo), React, TypeScript, Node.js, PostgreSQL, MySQL, SQL Server"],
  ["Prácticas", "TDD y pruebas automatizadas, code reviews, Git y Pull Requests, diseño orientado a objetos, código limpio, diseño de APIs REST"],
  ["Nube e infraestructura", "AWS, Azure, Docker, Kubernetes, CI/CD, Linux, Windows Server, Nginx, VMware, Proxmox"],
  ["ERP e integraciones", "Odoo 19 Enterprise, SAP, n8n, Power Automate, WhatsApp Business API, webhooks"],
  ["Datos e IA", "SQL, Power BI, pandas, scikit-learn, LLM con tool calling, RAG, Azure AI, Copilot Studio, OCR, visión por computadora"],
  ["Gestión", "Planificación de proyectos, gestión de procesos (ISO 9001), Scrum, Kanban, ITIL, ISO 27001"],
  ["Idiomas", "Español (nativo), inglés (intermedio-avanzado, ICPNA)"],
];

export const educacion = [
  ["Diplomado en Gerencia de Tecnologías de la Información", "Universidad Privada del Norte", "En curso, 2026"],
  ["Bachiller en Ingeniería de Sistemas de Información", "Universidad Tecnológica del Perú", "2020 – 2025"],
  ["Strategic Project Management · Business Analytics Program", "Harvard Division of Continuing Education (online)", "2025"],
  ["Aspire Leaders Program", "Aspire Institute (online)", "2025"],
];

export const certificaciones = [
  ["Microsoft Copilot Studio", ""],
  ["Analista de Datos", "Platzi, 2025"],
  ["Gestión de Proyectos", "WE, 2025"],
  ["Analista Junior en Ciberseguridad", "Cisco Networking Academy, 2024"],
  ["Full Stack Developer", "Oracle Academy, 2024"],
];
