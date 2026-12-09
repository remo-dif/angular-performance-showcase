import { isDevMode } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { AppComponent } from "./app/app.component";
import { appConfig } from "./app/app.config";

export async function bootstrapApp(): Promise<void> {
  if (
    isDevMode() &&
    new URLSearchParams(location.search).get("vitals") === "1"
  ) {
    const { onCLS, onINP, onLCP } = await import("web-vitals/attribution");
    onCLS((metric) => console.info("[Web Vitals]", metric));
    onINP((metric) => console.info("[Web Vitals]", metric));
    onLCP((metric) => console.info("[Web Vitals]", metric));
  }
  await bootstrapApplication(AppComponent, appConfig);
}
