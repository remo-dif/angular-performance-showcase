import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { IMAGE_LOADER, type ImageLoaderConfig } from '@angular/common';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';

function productImageLoader({ src, width }: ImageLoaderConfig): string {
  if (width === undefined) return src;
  const image = src.match(/^(.*)-\d+\.jpg$/);
  if (!image) throw new Error(`Unsupported product image path: ${src}`);
  return `${image[1]}-${width}.jpg`;
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    
    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'enabled',
        anchorScrolling: 'enabled'
      })
    ),
    
    provideHttpClient(),
    { provide: IMAGE_LOADER, useValue: productImageLoader },
  ]
};
