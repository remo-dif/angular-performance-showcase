import { delay, http, passthrough } from "msw";

export const handlers = [
  http.get("/fixtures/products-preview.json", async () => {
    await delay(350);
    return passthrough();
  }),
  http.get("/fixtures/products.json", async () => {
    await delay(350);
    return passthrough();
  }),
];
