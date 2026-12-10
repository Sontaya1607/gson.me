export const locales = ['en', 'th'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export const ui = {
	en: {
		skip: 'Skip to content',
		nav: {
			about: 'About',
			blog: 'Blog',
			uses: 'Uses',
		},
		blog: {
			title: 'Blog',
			description: 'Notes and articles on software engineering.',
			empty: 'Coming soon.',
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
			blog: 'บทความ',
			uses: 'เครื่องมือที่ใช้',
		},
		blog: {
			title: 'บทความ',
			description: 'บันทึกและบทความเกี่ยวกับการพัฒนาซอฟต์แวร์',
			empty: 'กำลังอัปเดตเร็ว ๆ นี้',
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
