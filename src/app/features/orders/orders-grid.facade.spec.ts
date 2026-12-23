import { provideHttpClient } from "@angular/common/http";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { TestBed } from "@angular/core/testing";
import type { GridApi, IGetRowsParams } from "ag-grid-community";
import { OrdersGridFacade } from "./orders-grid.facade";

describe("OrdersGridFacade", () => {
  let facade: OrdersGridFacade;
  let http: HttpTestingController;
  const block = (startRow: number): IGetRowsParams => ({
    startRow, endRow: startRow + 50, sortModel: [], filterModel: {}, api: {} as GridApi,
    successCallback: jasmine.createSpy("success"), failCallback: jasmine.createSpy("failure"), context: undefined,
  });

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting(), OrdersGridFacade] });
    facade = TestBed.inject(OrdersGridFacade);
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());

  it("maps a block to its server page and forwards the total", () => {
    const params = block(50);
    facade.datasource.getRows(params);
    expect(facade.loading()).toBeTrue();
    const response = { total: 20000, pageCount: 400, orders: [{ id: 51, product: "Product 1", quantity: 2, total: 20 }] };
    http.expectOne("/api/v1/orders?page=2").flush(response);
    expect(params.successCallback).toHaveBeenCalledOnceWith(response.orders, 20000);
    expect(facade.pageCount()).toBe(400);
    expect(facade.loading()).toBeFalse();
  });

  it("reports failure and cancels outstanding requests when the datasource is destroyed", () => {
    const failed = block(0);
    facade.datasource.getRows(failed);
    http.expectOne("/api/v1/orders?page=1").flush(null, { status: 503, statusText: "Unavailable" });
    expect(failed.failCallback).toHaveBeenCalledTimes(1);
    expect(facade.error()).toBeTrue();
    facade.clearError();
    expect(facade.error()).toBeFalse();
    const pending = block(50);
    facade.datasource.getRows(pending);
    const request = http.expectOne("/api/v1/orders?page=2");
    facade.datasource.destroy!();
    expect(request.cancelled).toBeTrue();
    expect(pending.successCallback).not.toHaveBeenCalled();
    expect(facade.loading()).toBeFalse();
  });
});
