export interface Testimonials {
	items: TestimonialItem[];
}

export interface TestimonialItem {
	order: number;
	quote: string;
	author_name: string;
	author_role: string;
	initials: string;
	gradient_start?: string;
	gradient_end?: string;
	quote_color?: string;
}
