import { Component, Input } from '@angular/core';
import { TestimonialItem } from '../../../../data/testimonials';

@Component({
	selector: 'testimonial',
	templateUrl: './testimonial.component.html',
	styleUrl: './testimonial.component.scss',
	standalone: false
})
export class TestimonialComponent {
	@Input() item!: TestimonialItem;

	get avatarGradient(): string {
		const a = this.item?.gradient_start || '#6e56cf';
		const b = this.item?.gradient_end || '#4493e0';
		return `linear-gradient(135deg, ${a}, ${b})`;
	}

	get quoteFill(): string {
		return this.item?.quote_color || 'rgba(167,139,250,0.5)';
	}
}
