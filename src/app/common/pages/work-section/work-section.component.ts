import { Component, OnInit } from '@angular/core';
import { APIService } from '../../../../services/api.service';
import { ProjectItem, Projects } from '../../../../data/projects';

@Component({
	selector: 'work-section',
	templateUrl: './work-section.component.html',
	styleUrl: './work-section.component.scss',
	standalone: false
})
export class WorkSectionComponent implements OnInit {

	projects: Projects = { items: [] };

	constructor(public api: APIService) {}

	ngOnInit(): void {
		this.api.getProjects().subscribe((res) => {
			const items: ProjectItem[] = [...res.data.items].sort((a, b) => a.order - b.order);
			this.projects = { items };
		});
	}
}
