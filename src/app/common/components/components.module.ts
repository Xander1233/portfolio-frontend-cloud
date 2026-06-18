import { NgModule } from "@angular/core";
import { TopBarComponent } from "./top-bar/top-bar.component";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { ExperienceComponent } from "./experience/experience.component";
import { HeroComponent } from "./hero/hero.component";
import { SectionHeaderComponent } from "./section-header/section-header.component";
import { WorkItemComponent } from "./work-item/work-item.component";
import { TestimonialComponent } from "./testimonial/testimonial.component";
import { FooterComponent } from "./footer/footer.component";

const components: any[] = [
	TopBarComponent,
	ExperienceComponent,
	HeroComponent,
	SectionHeaderComponent,
	WorkItemComponent,
	TestimonialComponent,
	FooterComponent
];

@NgModule({
	declarations: components,
	exports: [components],
	imports: [RouterModule, CommonModule]
})
export class ComponentsModule { }
