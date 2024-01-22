import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideClientHydration } from '@angular/platform-browser';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { ReviewListComponent } from './reviews/review-list.component';
import { HomeComponent } from './home/home.component';
import { PerformanceListComponent } from './performances/performance-list.component';
import { DjListComponent } from './djs/dj-list.component';
import { provideAnimations } from '@angular/platform-browser/animations';

export const appConfig: ApplicationConfig = {
  providers: 
  [provideRouter([{
            path: 'home', component: HomeComponent
        },
        { path: 'reviews', component: ReviewListComponent },
        { path: 'performances', component: PerformanceListComponent },
        { path: 'djs', component: DjListComponent },
        { path: '**', component: HomeComponent }]),
    provideHttpClient(withFetch()), provideAnimations(), provideAnimations()]
};
