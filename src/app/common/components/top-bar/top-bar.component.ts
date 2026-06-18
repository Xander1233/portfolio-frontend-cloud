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

	constructor(public api: APIService) {}

	ngOnInit(): void {
		this.api.getAbout().subscribe((res) => {
			this.about = res.data;
		});
	}
}
