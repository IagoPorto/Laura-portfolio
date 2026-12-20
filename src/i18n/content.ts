export const site = {
	name: 'Laura Blanco Pereiro',
	monogram: 'LB',
	role: 'Test Engineer',
	location: 'Vigo, Galicia, España',
	email: 'hola@laurablancopereiro.com',
	linkedin: 'https://www.linkedin.com/in/laurablancopereiro',
	github: 'https://github.com/LauraBlancoPereiro',
	/**
	 * Optional portrait. Put the image in public/ (e.g. public/laura.jpg, square, at least 480×480)
	 * and set photo: 'laura.jpg'. When empty, the hero shows the facts card without a photo.
	 */
	photo: '',
	/**
	 * Cloudflare Web Analytics token (Cloudflare → Analytics & Logs → Web Analytics → the site's JS snippet).
	 * It is public by design: it ends up in the page HTML. When empty, no analytics script is loaded.
	 * Cookieless, so no cookie banner is needed.
	 */
	analyticsToken: 'fd6bb1b03145487a8e9830544644245f',
};

export type Locale = 'es' | 'en';

export interface SkillGroup {
	name: string;
	items: string[];
}

export interface Job {
	company: string;
	position: string;
	period: string;
	/** Machine-readable dates (YYYY-MM) for <time datetime> and structured data. No end = current role. */
	start: string;
	end?: string;
	bullets: string[];
}

export interface Certification {
	/** Full official name, as on the certificate. */
	name: string;
	/** Short form for tight spaces (hero facts card). */
	short: string;
	issuer: string;
	/** Human-readable date in the page language, plus YYYY-MM for <time> and structured data. */
	period: string;
	date: string;
	id: string;
	/** Original PDF (kept as a secondary link: some phones download PDFs instead of showing them). */
	url: string;
	/** URL part of the certificate page: /certificados/<slug>/ and /en/certificates/<slug>/. */
	slug: string;
	/** Rendered image of the certificate in public/certificates/ (<image>-900.webp, <image>-1600.webp). */
	image: string;
	/** What the certificate image says, for screen readers and search engines. */
	imageAlt: string;
}

/** Path of a certificate page, base included (e.g. /certificados/istqb-ctfl/). */
export const certificatePath = (locale: Locale, slug: string) =>
	`${import.meta.env.BASE_URL}${locale === 'es' ? 'certificados' : 'en/certificates'}/${slug}/`;

export interface Project {
	name: string;
	kind: string;
	description: string;
	tech: string[];
}

export interface Content {
	meta: {
		title: string;
		description: string;
		jsonLd: string;
		/** Alt text of the social card image (public/og-<lang>.png). */
		cardAlt: string;
	};
	nav: { about: string; experience: string; skills: string; projects: string; contact: string };
	hero: {
		greeting: string;
		role: string;
		tagline: string;
		summary: string;
		ctaContact: string;
		ctaLinkedin: string;
		/** Labels for the quick-facts card next to the hero. */
		facts: { now: string; since: string; focus: string; studied: string; certified: string };
		/** Tools shown in the quick-facts card: picked from the skills list. */
		focus: string[];
	};
	about: { title: string; paragraphs: string[] };
	experience: { title: string; showMore: string; roles: Job[] };
	skills: { title: string; intro: string; groups: SkillGroup[] };
	projects: { title: string; intro: string; items: Project[] };
	education: { title: string; degree: string; school: string; period: string; date: string };
	certifications: {
		title: string;
		numberLabel: string;
		view: string;
		back: string;
		pdf: string;
		zoom: string;
		items: Certification[];
	};
	contact: { title: string; text: string; email: string; linkedin: string; github: string };
	footer: { rights: string; madeWith: string };
	notFound: { title: string; heading: string; text: string; back: string };
}

const es: Content = {
	meta: {
		title: 'Laura Blanco Pereiro — Test Engineer & Desarrolladora Full Stack',
		description:
			'Test Engineer en Vigo: automatización de pruebas con Robot Framework y Python, análisis de ECUs de automoción y trato directo con clientes. También desarrollo Full Stack (Django, Vue, React).',
		jsonLd: 'Ingeniera de Telecomunicaciones, Test Engineer y desarrolladora Full Stack afincada en Vigo.',
		cardAlt:
			'Tarjeta de Laura Blanco Pereiro: Test Engineer y desarrolladora Full Stack. Automatización de pruebas, ECUs de automoción y desarrollo web. Vigo, España.',
	},
	nav: {
		about: 'Sobre mí',
		experience: 'Experiencia',
		skills: 'Habilidades',
		projects: 'Proyectos',
		contact: 'Contacto',
	},
	hero: {
		greeting: 'Hola, soy',
		role: 'Test Engineer y desarrolladora web',
		tagline: 'Convierto el rigor técnico en calidad que se nota, con una pizca de creatividad.',
		summary:
			'Más de tres años en el sector tecnológico: empecé como desarrolladora Full Stack y hoy automatizo pruebas y detecto anomalías en sistemas de automoción para grandes fabricantes europeos, en contacto constante con el cliente.',
		ctaContact: 'Hablemos',
		ctaLinkedin: 'Ver LinkedIn',
		facts: { now: 'Ahora', since: 'desde', focus: 'Día a día', studied: 'Formación', certified: 'Certificación' },
		focus: ['Trato con clientes', 'Robot Framework', 'Python', 'CAN · LIN · Ethernet'],
	},
	about: {
		title: 'Sobre mí',
		paragraphs: [
			'Soy ingeniera de telecomunicaciones por la Universidade de Vigo. Mi carrera empezó en Technica Engineering como desarrolladora Full Stack y hoy me dedico a la automatización de pruebas, velando por que el software del sector de la automoción cumpla los estándares de calidad de los fabricantes más exigentes.',
			'Trabajar con clientes es parte de mi día a día: les informo de los resultados, coordino con ellos pruebas conjuntas y doy soporte técnico a otras empresas. Me gusta trabajar codo con codo con ellos.',
			'Me mueve el equilibrio entre rigor y creatividad: me gusta escribir código limpio y diseñar soluciones centradas en las personas. La tecnología que uso habitualmente incluye React, TypeScript, Python, Django y Robot Framework.',
			'Vivo en Vigo. Cuando no estoy automatizando una prueba o afinando una interfaz, me encontrarás buscando ese detalle que hace especial cada proyecto.',
		],
	},
	experience: {
		title: 'Experiencia',
		showMore: 'Ver {n} más',
		roles: [
			{
				company: 'Technica Engineering Spain',
				position: 'Test Engineer',
				period: 'Enero 2024 — Actualidad',
				start: '2024-01',
				bullets: [
					'Automatización de flujos de prueba con Robot Framework y Python, mejorando la cobertura de testing y reduciendo los tiempos de validación manual.',
					'Comunicación constante con el cliente, incluyendo reporte de resultados y coordinación de pruebas conjuntas.',
					'Soporte técnico a otras empresas a través de una plataforma especializada.',
					'Detección y análisis de anomalías funcionales en ECUs utilizadas por fabricantes líderes del sector automotriz.',
					'Ejecución de pruebas manuales y automatizadas para validar funcionalidades clave, asegurando el cumplimiento de los requisitos técnicos y de calidad del cliente.',
					'Gestión de herramientas de testing para la simulación y análisis de redes de comunicación (CAN, LIN, Ethernet).',
					'Integración de IA y manejo de agentes en los flujos de prueba para acelerar la detección y el análisis de incidencias.',
				],
			},
			{
				company: 'Technica Engineering Spain',
				position: 'Prácticas — Desarrolladora Full Stack',
				period: 'Julio 2023 — Diciembre 2023',
				start: '2023-07',
				end: '2023-12',
				bullets: [
					'Desarrollo de un webserver para la gestión de dispositivos hardware de la empresa y diseño de su arquitectura.',
					'Implementación de una API con Python y Django.',
					'Construcción de la interfaz de usuario con JavaScript, Vue.js y Quasar.',
					'Creación de la base de datos con PostgreSQL y módulo de gestión de usuarios con Active Directory y LDAP.',
					'Pruebas de estrés para validar el rendimiento, tests unitarios y participación en metodologías ágiles (Scrum).',
				],
			},
		],
	},
	skills: {
		title: 'Habilidades',
		intro: 'El conjunto de herramientas con el que trabajo cada día.',
		groups: [
			{
				name: 'Testing y automoción',
				items: [
					'Robot Framework',
					'Automatización de pruebas',
					'Pruebas manuales',
					'Tests unitarios',
					'CAN · LIN · Ethernet',
					'Firewall Protocol',
					'Análisis de ECUs',
				],
			},
			{
				name: 'Desarrollo',
				items: [
					'React.js',
					'TypeScript',
					'JavaScript',
					'Vue.js',
					'Quasar',
					'HTML & CSS',
					'Python',
					'Django',
					'REST APIs',
					'PostgreSQL',
					'DDD',
					'Git',
					'Active Directory · LDAP',
				],
			},
			{
				name: 'Forma de trabajar',
				items: [
					'Comunicación con clientes',
					'Coordinación de pruebas conjuntas',
					'Soporte técnico a empresas',
					'Scrum',
					'IA y agentes en testing',
				],
			},
		],
	},
	projects: {
		title: 'Proyectos',
		intro: 'Un vistazo a mi trabajo más destacado.',
		items: [
			{
				name: 'Webserver para gestión de dispositivos',
				kind: 'Proyecto profesional',
				description:
					'Aplicación completa para gestionar dispositivos hardware internos: desde el diseño de la arquitectura hasta la interfaz, la API y la base de datos. Incluye gestión de usuarios con Active Directory y LDAP, pruebas de estrés y tests unitarios.',
				tech: ['Django', 'Vue.js', 'Quasar', 'PostgreSQL', 'LDAP'],
			},
			{
				name: 'Automatización de pruebas de ECUs',
				kind: 'Proyecto profesional',
				description:
					'Diseño y automatización de flujos de prueba para unidades de control electrónico (ECUs) de fabricantes líderes de automoción, con Robot Framework y Python, incluyendo análisis de redes CAN, LIN y Ethernet.',
				tech: ['Robot Framework', 'Python', 'CAN', 'LIN', 'Ethernet'],
			},
		],
	},
	education: {
		title: 'Formación',
		degree: 'Ingeniería de Telecomunicaciones — mención Telemática',
		school: 'Universidade de Vigo',
		period: 'Julio 2024',
		date: '2024-07',
	},
	certifications: {
		title: 'Certificación',
		numberLabel: 'Nº de certificado',
		view: 'Ver certificado',
		back: 'Volver al portfolio',
		pdf: 'Abrir el PDF original',
		zoom: 'Ver a tamaño completo',
		items: [
			{
				name: 'ISTQB® Certified Tester, Foundation Level (v4.0)',
				short: 'ISTQB® CTFL v4.0',
				issuer: 'ISTQB® · iSQI GmbH',
				period: 'Agosto 2026',
				date: '2026-08',
				id: '26-CTFL 4-281186-12',
				url: 'https://laurablancopereiro.github.io/Certificates/26-CTFL%204-281186-12.pdf',
				slug: 'istqb-ctfl',
				image: 'certificates/istqb-ctfl',
				imageAlt:
					'Certificado: ISTQB® Certified Tester, Foundation Level (v4.0), aprobado el 23/08/2026 por Laura Blanco Pereiro. Certificado Nº 26-CTFL 4-281186-12. Cubre fundamentos del testing, testing a lo largo del ciclo de vida del software, testing estático, análisis y diseño de pruebas, gestión de las actividades de prueba y herramientas de prueba. Emitido por iSQI GmbH, firmado por Erika Goericke, CEO. Incluye un código QR de verificación de autenticidad.',
			},
		],
	},
	contact: {
		title: 'Hablemos',
		text: '¿Tienes un proyecto, una oportunidad o simplemente quieres saludar? Escríbeme y hablamos.',
		email: 'Enviar un correo',
		linkedin: 'LinkedIn',
		github: 'GitHub',
	},
	footer: { rights: 'Todos los derechos reservados.', madeWith: 'Hecho con cariño en Vigo.' },
	notFound: {
		title: 'Página no encontrada',
		heading: 'Ups, esta página se ha perdido.',
		text: 'Déjame ayudarte a volver al camino.',
		back: 'Volver al inicio',
	},
};

const en: Content = {
	meta: {
		title: 'Laura Blanco Pereiro — Test Engineer & Full Stack Developer',
		description:
			'Test Engineer with 3+ years in tech: test automation with Robot Framework and Python, automotive ECU analysis and direct work with clients. Also Full Stack development. Based in Vigo, Spain.',
		jsonLd: 'Telecommunications engineer, Test Engineer and Full Stack developer based in Vigo.',
		cardAlt:
			'Card for Laura Blanco Pereiro: Test Engineer and Full Stack Developer. Test automation, automotive ECUs and web development. Vigo, Spain.',
	},
	nav: { about: 'About', experience: 'Experience', skills: 'Skills', projects: 'Projects', contact: 'Contact' },
	hero: {
		greeting: 'Hi, I am',
		role: 'Test Engineer & web developer',
		tagline: 'Turning technical rigour into quality you can feel, with a hint of creativity.',
		summary:
			'Three-plus years in tech: I started as a Full Stack developer and today I automate tests and detect anomalies in automotive systems for major European manufacturers, in constant contact with the client.',
		ctaContact: 'Get in touch',
		ctaLinkedin: 'View LinkedIn',
		facts: { now: 'Now', since: 'since', focus: 'Day to day', studied: 'Education', certified: 'Certified' },
		focus: ['Working with clients', 'Robot Framework', 'Python', 'CAN · LIN · Ethernet'],
	},
	about: {
		title: 'About me',
		paragraphs: [
			'I hold a telecommunications engineering degree from the Universidade de Vigo. My career started at Technica Engineering as a Full Stack developer, and today I focus on test automation, making sure automotive software meets the quality standards of the most demanding manufacturers.',
			'Working with clients is part of my day to day: I report results to them, coordinate joint testing with them and provide technical support to other companies. I enjoy working shoulder to shoulder with them.',
			'I am driven by the balance between rigour and creativity: writing clean code and designing people-centred solutions. My everyday stack includes React, TypeScript, Python, Django and Robot Framework.',
			'I live in Vigo. When I am not automating a test or fine-tuning an interface, you will find me chasing the little detail that makes each project special.',
		],
	},
	experience: {
		title: 'Experience',
		showMore: 'Show {n} more',
		roles: [
			{
				company: 'Technica Engineering Spain',
				position: 'Test Engineer',
				period: 'January 2024 — Present',
				start: '2024-01',
				bullets: [
					'Automated test flows with Robot Framework and Python, improving test coverage and cutting manual validation time.',
					'Kept constant communication with the client, reporting results and coordinating joint testing.',
					'Provided technical support to other companies through a specialised platform.',
					'Detected and analysed functional anomalies in ECUs used by leading automotive manufacturers.',
					'Ran manual and automated tests to validate key features and ensure client technical and quality requirements are met.',
					'Managed testing tools for simulating and analysing communication networks (CAN, LIN, Ethernet).',
					'Brought AI and agent orchestration into test flows to speed up anomaly detection and analysis.',
				],
			},
			{
				company: 'Technica Engineering Spain',
				position: 'Internship — Full Stack Developer',
				period: 'July 2023 — December 2023',
				start: '2023-07',
				end: '2023-12',
				bullets: [
					"Built a web server for managing the company's hardware devices and designed its architecture.",
					'Implemented an API with Python and Django.',
					'Built the user interface with JavaScript, Vue.js and Quasar.',
					'Created the database with PostgreSQL and a user-management module with Active Directory and LDAP.',
					'Ran stress tests to validate performance, wrote unit tests and took part in Scrum ceremonies.',
				],
			},
		],
	},
	skills: {
		title: 'Skills',
		intro: 'The toolbox I work with every day.',
		groups: [
			{
				name: 'Testing & automotive',
				items: [
					'Robot Framework',
					'Test automation',
					'Manual testing',
					'Unit tests',
					'CAN · LIN · Ethernet',
					'Firewall Protocol',
					'ECU analysis',
				],
			},
			{
				name: 'Development',
				items: [
					'React.js',
					'TypeScript',
					'JavaScript',
					'Vue.js',
					'Quasar',
					'HTML & CSS',
					'Python',
					'Django',
					'REST APIs',
					'PostgreSQL',
					'DDD',
					'Git',
					'Active Directory · LDAP',
				],
			},
			{
				name: 'Ways of working',
				items: [
					'Client communication',
					'Joint test coordination',
					'Technical support for companies',
					'Scrum',
					'AI & agents in testing',
				],
			},
		],
	},
	projects: {
		title: 'Projects',
		intro: 'A look at my most notable work.',
		items: [
			{
				name: 'Web server for device management',
				kind: 'Professional project',
				description:
					'Full application to manage internal hardware devices: from architecture design to UI, API and database. Includes user management with Active Directory and LDAP, stress tests and unit tests.',
				tech: ['Django', 'Vue.js', 'Quasar', 'PostgreSQL', 'LDAP'],
			},
			{
				name: 'ECU test automation',
				kind: 'Professional project',
				description:
					'Designed and automated test flows for electronic control units (ECUs) of leading automotive manufacturers using Robot Framework and Python, including analysis of CAN, LIN and Ethernet networks.',
				tech: ['Robot Framework', 'Python', 'CAN', 'LIN', 'Ethernet'],
			},
		],
	},
	education: {
		title: 'Education',
		degree: 'Telecommunications Engineering — Telematics track',
		school: 'Universidade de Vigo',
		period: 'July 2024',
		date: '2024-07',
	},
	certifications: {
		title: 'Certification',
		numberLabel: 'Certificate no.',
		view: 'View certificate',
		back: 'Back to portfolio',
		pdf: 'Open the original PDF',
		zoom: 'View full size',
		items: [
			{
				name: 'ISTQB® Certified Tester, Foundation Level (v4.0)',
				short: 'ISTQB® CTFL v4.0',
				issuer: 'ISTQB® · iSQI GmbH',
				period: 'August 2026',
				date: '2026-08',
				id: '26-CTFL 4-281186-12',
				url: 'https://laurablancopereiro.github.io/Certificates/26-CTFL%204-281186-12.pdf',
				slug: 'istqb-ctfl',
				image: 'certificates/istqb-ctfl',
				imageAlt:
					'Certificate: ISTQB® Certified Tester, Foundation Level (v4.0), successfully passed on 23/08/2026 by Laura Blanco Pereiro. Certificate No. 26-CTFL 4-281186-12. Covers the fundamentals of testing, testing throughout the software development lifecycle, static testing, test analysis and design, managing the test activities and test tools. Issued by iSQI GmbH, signed by Erika Goericke, CEO. Includes an authenticity-check QR code.',
			},
		],
	},
	contact: {
		title: "Let's talk",
		text: "Have a project, an opportunity or just want to say hi? Drop me a line and let's talk.",
		email: 'Send an email',
		linkedin: 'LinkedIn',
		github: 'GitHub',
	},
	footer: { rights: 'All rights reserved.', madeWith: 'Made with love in Vigo.' },
	notFound: {
		title: 'Page not found',
		heading: 'Oops, this page got lost.',
		text: 'Let me help you find your way back.',
		back: 'Back to home',
	},
};

export const ui: Record<Locale, Content> = { es, en };
