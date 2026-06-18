import { Component, Input } from '@angular/core';

@Component({
	selector: 'section-header',
	templateUrl: './section-header.component.html',
	styleUrl: './section-header.component.scss',
	standalone: false
})
export class SectionHeaderComponent {
	@Input() eyebrow = '';
	@Input() title = '';
	@Input() description?: string;
}
