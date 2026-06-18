import { Component, OnDestroy, OnInit } from '@angular/core';
import { APIService } from '../../../../services/api.service';
import { PersonalInformation } from '../../../../data/personalInformation';

@Component({
	selector: 'site-footer',
	templateUrl: './footer.component.html',
	styleUrl: './footer.component.scss',
	standalone: false
})
export class FooterComponent implements OnInit, OnDestroy {

	personalInformation: PersonalInformation = {
		first_name: '',
		last_name: '',
		birthdate: 0,
		email: '',
		location: '',
		location_city: '',
		links: []
	};

	time = '··:··';
	private timer: ReturnType<typeof setInterval> | null = null;

	constructor(public api: APIService) {}

	ngOnInit(): void {
		this.tick();
		this.timer = setInterval(() => this.tick(), 30000);
		this.api.getPersonalInformation().subscribe((res) => {
			this.personalInformation = res.data;
		});
	}

	ngOnDestroy(): void {
		if (this.timer) clearInterval(this.timer);
	}

	get fullName(): string {
		return `${this.personalInformation.first_name || ''} ${this.personalInformation.last_name || ''}`.trim();
	}

	get city(): string {
		return this.personalInformation.location_city || '';
	}

	get year(): number {
		return new Date().getFullYear();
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
