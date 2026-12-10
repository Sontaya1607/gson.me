export type Locale = 'en' | 'th';

export function resolveLocale(currentLocale: string | undefined): Locale {
	return currentLocale === 'th' ? 'th' : 'en';
}

export const ui = {
	en: {
		skip: 'Skip to content',
		nav: {
			about: 'About',
			uses: 'Uses',
		},
		sections: {
			experience: 'Experience',
			projects: 'Highlighted Projects',
			technologies: 'Technologies',
			contact: 'Contact',
		},
		contact: {
			prefix: 'Find me on',
			emailJoin: ', send an email to',
			phoneJoin: ', or call',
			copy: '(copy)',
			copied: '(copied)',
		},
		gpa: 'GPA',
	},
	th: {
		skip: 'ข้ามไปยังเนื้อหา',
		nav: {
			about: 'เกี่ยวกับ',
			uses: 'เครื่องมือที่ใช้',
		},
		sections: {
			experience: 'ประสบการณ์ทำงาน',
			projects: 'โปรเจกต์เด่น',
			technologies: 'เทคโนโลยีที่ใช้',
			contact: 'ติดต่อ',
		},
		contact: {
			prefix: 'ติดตามผมได้ที่',
			emailJoin: 'ส่งอีเมลมาที่',
			phoneJoin: 'หรือโทร',
			copy: '(คัดลอก)',
			copied: '(คัดลอกแล้ว)',
		},
		gpa: 'เกรดเฉลี่ย',
	},
} as const;
