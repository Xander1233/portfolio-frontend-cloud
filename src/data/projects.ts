export interface Projects {
	items: ProjectItem[];
}

export interface ProjectItem {
	order: number;
	title: string;
	description: string;
	url: string;
	tags: string[];
	badge?: string;
	badge_variant?: 'green' | 'neutral' | 'orange';
	preview_title?: string;
	preview_lines?: ProjectPreviewLine[];
	accent_color?: string;
}

export interface ProjectPreviewLine {
	segments: ProjectPreviewSegment[];
}

export interface ProjectPreviewSegment {
	text: string;
	color?: string;
}
