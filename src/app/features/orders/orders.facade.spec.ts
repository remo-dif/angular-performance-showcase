import { provideHttpClient } from "@angular/common/http";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { TestBed } from "@angular/core/testing";
import { ORDER_PAGE_SIZE, orderPageUrl, type OrderPage } from "../../data/orders";
import { OrdersFacade } from "./orders.facade";

describe("OrdersFacade", () => {
  let facade: OrdersFacade;
  let http: HttpTestingController;

  function respond(page: number): OrderPage {
    const data = {
      total: 20000,
      pageCount: 400,
      orders: [{ id: (page - 1) * ORDER_PAGE_SIZE + 1, product: "Product", quantity: 1, total: 10 }],
    };
    http.expectOne(orderPageUrl(page)).flush(data);
    expect(facade.data()).toEqual(data);
    expect(facade.loading()).toBeFalse();
    return data;
  }

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting(), OrdersFacade] });
    http = TestBed.inject(HttpTestingController);
    facade = TestBed.inject(OrdersFacade);
  });

  afterEach(() => http.verify());

  it("reuses cached pages and evicts the least recently visited page after three", () => {
    const first = respond(1);
    facade.changePage(1);
    const second = respond(2);
    facade.changePage(1);
    respond(3);
    facade.changePage(-1);
    expect(facade.data()).toEqual(second);
    facade.changePage(-1);
    expect(facade.data()).toEqual(first);
    facade.changePage(3);
    respond(4);
    facade.changePage(-3);
    expect(facade.data()).toEqual(first);
    facade.changePage(1);
    expect(facade.data()).toEqual(second);
    facade.changePage(1);
    expect(facade.loading()).toBeTrue();
    respond(3);
  });

  it("does not cache failed requests and preserves pagination and retry", () => {
    const first = respond(1);
    facade.changePage(1);
    facade.changePage(1);
    http.expectOne(orderPageUrl(2)).flush(null, { status: 503, statusText: "Unavailable" });
    expect(facade.error()).toBeTrue();
    expect(facade.loading()).toBeFalse();
    expect(facade.page()).toBe(2);
    expect(facade.pageCount()).toBe(400);
    facade.changePage(-1);
    expect(facade.data()).toEqual(first);
    expect(facade.error()).toBeFalse();
    facade.changePage(1);
    http.expectOne(orderPageUrl(2)).flush(null, { status: 503, statusText: "Unavailable" });
    facade.retry();
    respond(2);
    expect(facade.error()).toBeFalse();
  });

  it("cancels the request when its injection context is destroyed", () => {
    const request = http.expectOne(orderPageUrl(1));
    TestBed.resetTestingModule();
    expect(request.cancelled).toBeTrue();
  });
});
