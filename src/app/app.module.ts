import { ErrorHandler, InjectionToken, NgModule } from "@angular/core";
import { AppComponent } from "./app.component";
import { PagesModule } from "./common/pages/pages.module";
import { PipesModule } from "./common/pipes/pipes.module";
import { ComponentsModule } from "./common/components/components.module";
import { BrowserModule, Title } from "@angular/platform-browser";
import { AppRoutingModule } from "./app.routes";
import { provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import PROVIDERS from '../services';
import { environment } from "../environments/environment";
import { RumErrorHandler } from "../util/cwr-error-handler";

export const API_BASE_URL = new InjectionToken<string>("API_BASE_URL");
export const CDN_BASE_URL = new InjectionToken<string>("CDN_BASE_URL");

@NgModule({
	declarations: [AppComponent],
	imports: [
		PagesModule,
		PipesModule,
		ComponentsModule,
		BrowserModule,
		AppRoutingModule
	],
	providers: [
		Title,
		provideHttpClient(withInterceptorsFromDi()),
		provideZoneChangeDetection({ eventCoalescing: true }),
		provideRouter(routes),
		{ provide: API_BASE_URL, useValue: environment.apiBaseUrl },
		{ provide: CDN_BASE_URL, useValue: environment.cdnBaseUrl },
		{ provide: ErrorHandler, useClass: RumErrorHandler },
		...PROVIDERS
	],
	bootstrap: [AppComponent]
})
export class AppModule { }
