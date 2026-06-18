import { Component, Input } from '@angular/core';
import { ExperienceCareer, ExperienceItem } from '../../../../data/experience';

@Component({
	selector: 'experience',
	templateUrl: './experience.component.html',
	styleUrl: './experience.component.scss',
	standalone: false
})
export class ExperienceComponent {

	@Input() item!: ExperienceItem;
	@Input() isLast = false;

	get sortedCareers(): ExperienceCareer[] {
		return [...(this.item?.career ?? [])].sort((a, b) => a.order - b.order);
	}

	get dateRange(): string {
		return this.formatRange(this.item?.start, this.item?.end, this.item?.current);
	}

	careerDateRange(career: ExperienceCareer): string {
		return this.formatRange(career.start, career.end, career.current);
	}

	careerDescription(career: ExperienceCareer): string {
		return (career.description ?? []).join(' ');
	}

	private formatRange(start: string | undefined, end: string | undefined, current: boolean | undefined): string {
		const endLabel = current ? 'Present' : (end ?? '');
		return [start ?? '', endLabel].filter(Boolean).join(' — ');
	}
}
