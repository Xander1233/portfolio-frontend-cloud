import { Component, OnInit } from '@angular/core';
import { APIService } from '../../../../services/api.service';
import { SkillItem } from '../../../../data/skills';

interface StackGroup {
	category: string;
	items: SkillItem[];
}

@Component({
	selector: 'tech-stack',
	templateUrl: './tech-stack.component.html',
	styleUrl: './tech-stack.component.scss',
	standalone: false
})
export class TechStackComponent implements OnInit {

	groups: StackGroup[] = [];

	constructor(public api: APIService) {}

	ngOnInit(): void {
		this.api.getSkills().subscribe((stack) => {
			const items = [...stack.data.items].sort((a, b) => b.level - a.level);
			const byCategory = new Map<string, SkillItem[]>();
			for (const item of items) {
				const key = item.category || 'Other';
				if (!byCategory.has(key)) byCategory.set(key, []);
				byCategory.get(key)!.push(item);
			}
			this.groups = Array.from(byCategory.entries()).map(([category, items]) => ({ category, items }));
		});
	}
}
