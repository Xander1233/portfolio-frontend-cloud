import { Component, Input } from '@angular/core';
import { ProjectItem } from '../../../../data/projects';

@Component({
	selector: 'work-item',
	templateUrl: './work-item.component.html',
	styleUrl: './work-item.component.scss',
	standalone: false
})
export class WorkItemComponent {
	@Input() item!: ProjectItem;
	@Input() index = 0;

	get orderLabel(): string {
		return String(this.index + 1).padStart(2, '0');
	}

	get badgeClass(): string {
		switch (this.item?.badge_variant) {
			case 'green': return 'badge badge-green';
			case 'orange': return 'badge badge-orange';
			default: return 'badge badge-neutral';
		}
	}
}
