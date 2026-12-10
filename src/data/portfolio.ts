export interface Profile {
	name: string;
	handle: string;
	domain: string;
	role: string;
	tagline: string;
	summary: string;
	location: string;
	email: string;
	phone: string;
	phoneHref: string;
	github: string;
	githubLabel: string;
	currentCompany: string;
	currentPlatform: string;
}

export interface HighlightMetric {
	label: string;
	value: string;
	detail: string;
}

export type ProjectCategory = 'fullstack' | 'frontend' | 'platform';

export interface ProjectItem {
	id: string;
	title: string;
	company: string;
	period: string;
	category: ProjectCategory;
	categoryLabel: string;
	featured?: boolean;
	summary: string;
	highlights: string[];
	partners?: string[];
	tech: string[];
}

export interface ExperienceItem {
	id: string;
	role: string;
	company: string;
	location: string;
	period: string;
	current?: boolean;
	highlights: string[];
	tags: string[];
}

export interface EducationItem {
	institution: string;
	location: string;
	degree: string;
	gpa: string;
	period: string;
}

export interface SkillCategory {
	id: 'languages' | 'frontend' | 'backend' | 'database' | 'devops' | 'testing';
	title: string;
	items: string[];
}

export const profile: Profile = {
	name: 'Sontaya Rungsaard',
	handle: 'GSON',
	domain: 'gson.me',
	role: 'Software Engineer',
	tagline: 'Full-Stack Web Engineer',
	summary:
		'Software Engineer with 6+ years of experience building and shipping production web applications. Experienced in full-stack development with React, Next.js, Golang, and Node.js.',
	location: 'Bangkok, Thailand',
	email: 'sontaya.rungsaard@gmail.com',
	phone: '(+66) 94-475-2184',
	phoneHref: 'tel:+66944752184',
	github: 'https://github.com/Sontaya1607',
	githubLabel: 'github.com/Sontaya1607',
	currentCompany: 'Muangthai Broker Co., Ltd.',
	currentPlatform: 'Gettgo',
};

export const heroSpecs: HighlightMetric[] = [
	{
		label: 'Experience',
		value: '6+ Years',
		detail: 'Production web apps (Dec 2019 – Present)',
	},
	{
		label: 'Current Role',
		value: 'Software Engineer',
		detail: 'Muangthai Broker · Gettgo Platform',
	},
	{
		label: 'White-Label Scale',
		value: '6 Enterprise Partners',
		detail: 'Big C, MaxMe, GPF, Bangchak, Sansiri, The1',
	},
	{
		label: 'Primary Stack',
		value: 'TypeScript · React · Next.js · Go',
		detail: 'Plus Vue/Nuxt, Node.js, NestJS & PostgreSQL',
	},
];

export const projects: ProjectItem[] = [
	{
		id: 'gettgo-white-label',
		title: 'Gettgo Insurance Products & White-Label Engine',
		company: 'Muangthai Broker',
		period: '2024 – Present',
		category: 'fullstack',
		categoryLabel: 'Full-Stack',
		featured: true,
		summary:
			'End-to-end development of Personal Accident and Cancer insurance products alongside maintaining and enhancing Travel, Motor, and core insurance offerings on the Gettgo platform, plus a configurable white-label system powering six major enterprise partners.',
		partners: ['Big C', 'MaxMe', 'GPF', 'Bangchak', 'Sansiri', 'The1'],
		highlights: [
			'Delivered Personal Accident and Cancer insurance flows end-to-end with Next.js and Golang.',
			'Built theme-based configurations and reusable UI components for faster partner onboarding and consistent branding.',
			'Managed production releases, code reviews, and deployments via GitLab CI/CD.',
		],
		tech: ['Next.js', 'Golang', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'GitLab CI/CD'],
	},
	{
		id: 'line-liff-insurance',
		title: 'LINE LIFF Policy & Renewal App',
		company: 'Muangthai Broker',
		period: '2024 – Present',
		category: 'fullstack',
		categoryLabel: 'Full-Stack',
		summary:
			'Customer-facing LINE LIFF web application enabling policyholders to authenticate with LINE, view active coverage, and renew expiring insurance policies seamlessly inside LINE.',
		highlights: [
			'Integrated LINE authentication and policy management flows tailored for mobile LINE users.',
			'Connected expiring-coverage renewal workflows through the LINE Messaging API.',
		],
		tech: ['LINE LIFF', 'LINE Messaging API', 'React.js', 'TypeScript', 'Golang'],
	},
	{
		id: 'installment-contract',
		title: 'Installment Contract Management System',
		company: 'Muangthai Broker',
		period: '2024 – Present',
		category: 'fullstack',
		categoryLabel: 'Full-Stack',
		summary:
			'Full-stack operational workflow platform automating installment contract lifecycles from creation through quality control approval and customer delivery.',
		highlights: [
			'Built end-to-end workflows for contract creation, document uploads, and automated PDF generation.',
			'Implemented QC approval stages and automated customer email notifications.',
		],
		tech: ['React.js', 'Next.js', 'Golang', 'PostgreSQL', 'PDF Generation'],
	},
	{
		id: 'thai-election-realtime',
		title: 'Real-Time Thai Election Reporting Platforms',
		company: 'VIVE Digital',
		period: '2022 – 2023',
		category: 'platform',
		categoryLabel: 'Real-Time & Platform',
		summary:
			'Mission-critical real-time result submission and live public reporting web applications built for both the 2022 Bangkok gubernatorial election and the 2023 Thai general election.',
		highlights: [
			'Built the 2022 Bangkok gubernatorial real-time result submission website in Vue 3 and Tailwind CSS, along with NestJS APIs for live reporting.',
			'Built and deployed the 2023 Thai general election real-time reporting website using Nuxt 3 and Windi CSS.',
		],
		tech: ['Vue 3', 'Nuxt 3', 'NestJS', 'Tailwind CSS', 'Windi CSS', 'Real-Time APIs'],
	},
	{
		id: 'coupon-management',
		title: 'Coupon Management System',
		company: 'Muangthai Broker',
		period: '2024 – Present',
		category: 'frontend',
		categoryLabel: 'Frontend',
		summary:
			'Internal promotional and coupon management platform built to streamline campaign setup, management, and backend integration.',
		highlights: [
			'Led frontend architecture and implementation in React with clean, maintainable component patterns.',
			'Contributed to backend development and cross-system integration.',
		],
		tech: ['React.js', 'TypeScript', 'Node.js', 'System Integration'],
	},
	{
		id: 'membership-land-data',
		title: 'Membership & Land Data Platforms',
		company: 'VIVE Digital',
		period: '2019 – 2024',
		category: 'frontend',
		categoryLabel: 'Frontend',
		summary:
			'Long-running client platforms spanning multi-channel membership systems and a dedicated land data management web application.',
		highlights: [
			'Built and maintained membership systems across Vue 2, Nuxt 2, Flutter 2, and NestJS with unit and E2E test suites in Jest and Cypress.',
			'Developed and maintained a land data management web application with Vue 3.',
		],
		tech: ['Vue 3', 'Vue 2', 'Nuxt 2', 'Flutter 2', 'NestJS', 'Jest', 'Cypress'],
	},
];

export const experiences: ExperienceItem[] = [
	{
		id: 'muangthai-broker',
		role: 'Software Engineer',
		company: 'Muangthai Broker Co., Ltd.',
		location: 'Bangkok, TH',
		period: 'July 2024 – Present',
		current: true,
		highlights: [
			'Developed Personal Accident and Cancer insurance products end-to-end using Next.js and Golang, while maintaining and enhancing Travel, Motor, and other insurance products on the Gettgo platform.',
			'Built and maintained white-label solutions for six partners (Big C, MaxMe, GPF, Bangchak, Sansiri, and The1) using theme-based configurations and reusable UI components, enabling faster partner onboarding and consistent branding.',
			'Designed and developed a LINE LIFF application that enables customers to log in with LINE, view their insurance policies, and renew expiring coverage through the LINE Messaging API.',
			'Built a full-stack installment contract management system with workflows for contract creation, document upload, PDF generation, QC approval, and automated customer email notifications.',
			'Led the frontend architecture and development of the Coupon Management System using React, with contributions to backend development and system integration.',
			'Managed production releases, including code reviews and deployments through GitLab CI/CD, ensuring reliable and high-quality software delivery.',
		],
		tags: ['Next.js', 'React.js', 'TypeScript', 'Golang', 'LINE LIFF', 'PostgreSQL', 'GitLab CI/CD'],
	},
	{
		id: 'vive-digital',
		role: 'Frontend Developer',
		company: 'VIVE Digital Co., Ltd.',
		location: 'Bangkok, TH',
		period: 'Dec 2019 – May 2024',
		highlights: [
			'Developed and maintained membership systems, including writing unit tests and end-to-end tests for websites using Vue 2, Nuxt 2, Flutter 2, Jest, Cypress, and NestJS.',
			'Developed and maintained a land data management website using Vue 3.',
			'Created a real-time election result submission website using Vue 3 and Tailwind CSS, alongside implementing NestJS APIs for real-time reporting during the 2022 Bangkok gubernatorial election.',
			'Created a real-time reporting website for the 2023 Thai general election results, including deployment, using Nuxt 3 and Windi CSS.',
		],
		tags: ['Vue 2/3', 'Nuxt 2/3', 'NestJS', 'Tailwind CSS', 'Windi CSS', 'Flutter 2', 'Jest', 'Cypress'],
	},
];

export const education: EducationItem = {
	institution: 'Burapha University',
	location: 'Chonburi, Thailand',
	degree: 'Bachelor of Science, Information Technology',
	gpa: '3.17',
	period: 'May 2015 – June 2019',
};

export const skillCategories: SkillCategory[] = [
	{
		id: 'languages',
		title: 'Languages',
		items: ['TypeScript', 'JavaScript', 'Golang', 'SQL'],
	},
	{
		id: 'frontend',
		title: 'Frontend',
		items: ['React.js', 'Next.js', 'Vue.js', 'Nuxt.js', 'Tailwind CSS'],
	},
	{
		id: 'backend',
		title: 'Backend',
		items: ['Node.js', 'NestJS'],
	},
	{
		id: 'database',
		title: 'Database',
		items: ['PostgreSQL'],
	},
	{
		id: 'devops',
		title: 'Tools & DevOps',
		items: ['Docker', 'Git', 'GitLab CI/CD', 'GCP'],
	},
	{
		id: 'testing',
		title: 'Testing',
		items: ['Cypress', 'Playwright', 'Jest'],
	},
];
