import { NgModule } from "@angular/core";
import { LandingComponent } from "./landing/landing.component"
import { ComponentsModule } from "../components/components.module";
import { NotFoundComponent } from "./errors/not-found/not-found.component";
import { ForbiddenComponent } from "./errors/forbidden.component/forbidden.component";
import { RouterModule } from "@angular/router";
import { InternalServerErrorComponent } from "./errors/internal-server-error/internal-server-error.component";
import { ExperienceSectionComponent } from "./experience-section/experience-section.component";
import { TechStackComponent } from "./tech-stack/tech-stack.component";
import { WorkSectionComponent } from "./work-section/work-section.component";
import { TestimonialsSectionComponent } from "./testimonials-section/testimonials-section.component";
import { ContactSectionComponent } from "./contact-section/contact-section.component";
import { CommonModule } from "@angular/common";

const pages: any[] = [
	LandingComponent,
	ExperienceSectionComponent,
	TechStackComponent,
	WorkSectionComponent,
	TestimonialsSectionComponent,
	ContactSectionComponent
];

const errorPages: any[] = [
	NotFoundComponent,
	ForbiddenComponent,
	InternalServerErrorComponent
];

@NgModule({
	imports: [ComponentsModule, RouterModule, CommonModule],
	exports: [],
	declarations: [...pages, ...errorPages]
})
export class PagesModule { }
