import { delay, http, passthrough } from "msw";

export const handlers = [
  http.get("/api/v1/products/preview", async () => {
    await delay(350);
    return passthrough();
  }),
  http.get("/api/v1/products/pages", async () => {
    await delay(350);
    return passthrough();
  }),
  http.get("/api/v1/products", async () => {
    await delay(350);
    return passthrough();
  }),
];
