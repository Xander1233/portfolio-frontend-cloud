import { Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';
import { APIService } from '../../../../services/api.service';
import { PersonalInformation, PersonalInfoLink } from '../../../../data/personalInformation';
import { About } from '../../../../data/about';

interface ContactCard {
	label: string;
	value: string;
	href: string;
	external: boolean;
}

@Component({
	selector: 'contact-section',
	templateUrl: './contact-section.component.html',
	styleUrl: './contact-section.component.scss',
	standalone: false
})
export class ContactSectionComponent implements OnInit {

	personalInformation: PersonalInformation = {
		first_name: '',
		last_name: '',
		birthdate: 0,
		email: '',
		location: '',
		location_city: '',
		links: []
	};
	about: About = { headline: '', content: '', cv_link: '' };

	cards: ContactCard[] = [];

	constructor(public api: APIService) {}

	ngOnInit(): void {
		forkJoin([
			this.api.getPersonalInformation(),
			this.api.getAbout()
		]).subscribe(([personal, about]) => {
			this.personalInformation = personal.data;
			this.about = about.data;
			this.cards = this.buildCards(this.personalInformation);
		});
	}

	private buildCards(info: PersonalInformation): ContactCard[] {
		const cards: ContactCard[] = [];
		if (info.email) {
			cards.push({
				label: 'Email',
				value: info.email,
				href: `mailto:${info.email}`,
				external: false
			});
		}
		for (const link of info.links || []) {
			cards.push({
				label: this.linkLabel(link),
				value: this.linkValue(link),
				href: link.url,
				external: true
			});
		}
		return cards;
	}

	private linkLabel(link: PersonalInfoLink): string {
		return link.name;
	}

	private linkValue(link: PersonalInfoLink): string {
		try {
			const url = new URL(link.url);
			const path = url.pathname.replace(/^\/+|\/+$/g, '');
			if (path) return path.split('/').pop() || link.url;
			return url.hostname;
		} catch {
			return link.url;
		}
	}
}
