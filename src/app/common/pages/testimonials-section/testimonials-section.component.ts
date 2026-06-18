import { Component, OnInit } from '@angular/core';
import { APIService } from '../../../../services/api.service';
import { Testimonials } from '../../../../data/testimonials';

@Component({
	selector: 'testimonials-section',
	templateUrl: './testimonials-section.component.html',
	styleUrl: './testimonials-section.component.scss',
	standalone: false
})
export class TestimonialsSectionComponent implements OnInit {

	testimonials: Testimonials = { items: [] };

	constructor(public api: APIService) {}

	ngOnInit(): void {
		this.api.getTestimonials().subscribe((res) => {
			const items = [...res.data.items].sort((a, b) => a.order - b.order);
			this.testimonials = { items };
		});
	}
}
