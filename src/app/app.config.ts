import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import {APP_CONFIG} from './shared/config/configuration'
import { GameCollection } from './services/game-collection';
import { MockGameCollection } from './services/mock-game-collection';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { loadingIntercepter } from './services/loading-intercepter';
import { ErrorIntercepter } from './services/error-intercepter';
import { provideNativeDateAdapter } from '@angular/material/core';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideNativeDateAdapter(),
    provideHttpClient(withInterceptors([loadingIntercepter, ErrorIntercepter])),
    {
      provide: APP_CONFIG,
      useValue: {
        apiBaseUrl: 'https://www.freetogame.com/api',
        //** THE THING I NEED TO CHANGE TO ALTER THE FILTER **//
        defaultFilter: 'all',
        //** ********************************************** **//
      },
    },
    {
      provide: GameCollection,
      //** THE THING I NEED TO TOGGLE WHEN I NEED TO USE THE MOCK COLLECTION **//
      useClass: GameCollection,
      //** ***************************************************************** **//
    },

  ],
};
