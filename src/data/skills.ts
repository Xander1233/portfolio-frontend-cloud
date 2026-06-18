export interface Skills {
	items: SkillItem[];
}

export interface SkillItem {
	name: string;
	level: number;
	logo: string;
	logo_color: string;
	category?: string;
}
