import { Component, OnInit } from '@angular/core';
import { APIService } from '../../../../services/api.service';
import { About } from '../../../../data/about';

@Component({
	selector: 'top-bar',
	templateUrl: './top-bar.component.html',
	styleUrl: './top-bar.component.scss',
	standalone: false
})
export class TopBarComponent implements OnInit {

	about: About = { headline: '', content: '', cv_link: '' };

	links: { name: string; link: string }[] = [
		{ name: 'Stack', link: '#stack' },
		{ name: 'Projects', link: '#work' },
		{ name: 'Experience', link: '#experience' },
		{ name: 'Testimonials', link: '#testimonials' },
		{ name: 'Contact', link: '#contact' }
	];

	constructor(public api: APIService) {}

	ngOnInit(): void {
		this.api.getAbout().subscribe((res) => {
			this.about = res.data;
		});
	}
}
