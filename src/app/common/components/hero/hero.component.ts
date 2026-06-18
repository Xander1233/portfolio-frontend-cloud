import { Component, OnDestroy, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';
import { APIService } from '../../../../services/api.service';
import { About } from '../../../../data/about';
import { PersonalInformation } from '../../../../data/personalInformation';

@Component({
	selector: 'hero',
	templateUrl: './hero.component.html',
	styleUrl: './hero.component.scss',
	standalone: false
})
export class HeroComponent implements OnInit, OnDestroy {

	personalInformation: PersonalInformation = {
		first_name: '',
		last_name: '',
		birthdate: 0,
		email: '',
		location: '',
		location_city: '',
		links: []
	};
	about: About = {
		headline: '',
		content: '',
		cv_link: '',
		subtitle: '',
		availability_text: ''
	};

	time = '··:··';
	private timer: ReturnType<typeof setInterval> | null = null;

	constructor(public service: APIService) {}

	ngOnInit(): void {
		this.tick();
		this.timer = setInterval(() => this.tick(), 30000);

		forkJoin([
			this.service.getAbout(),
			this.service.getPersonalInformation()
		]).subscribe(([about, personal]) => {
			this.about = about.data;
			this.personalInformation = personal.data;
		});
	}

	ngOnDestroy(): void {
		if (this.timer) clearInterval(this.timer);
	}

	get fullName(): string {
		const first = this.personalInformation.first_name || '';
		const last = this.personalInformation.last_name || '';
		return `${first} ${last}`.trim();
	}

	get locationLabel(): string {
		const city = this.personalInformation.location_city;
		const country = this.personalInformation.location;
		return [city, country].filter(Boolean).join(', ');
	}

	private tick(): void {
		try {
			this.time = new Intl.DateTimeFormat('en-GB', {
				hour: '2-digit',
				minute: '2-digit',
				timeZone: 'Europe/Berlin'
			}).format(new Date());
		} catch (e) {
			// keep placeholder
		}
	}
}
