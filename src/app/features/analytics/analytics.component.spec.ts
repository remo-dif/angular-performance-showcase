import { provideHttpClient } from "@angular/common/http";
import {
  HttpTestingController,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
import { provideZonelessChangeDetection } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { AnalyticsComponent } from "./analytics.component";

describe("AnalyticsComponent", () => {
  const totalsUrl = "/fixtures/analytics-order-totals.json";

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [AnalyticsComponent],
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
  });

  afterEach(() => TestBed.inject(HttpTestingController).verify());

  it("caches chart coordinates across repeated checks and recalculates when totals change", async () => {
    const fixture = TestBed.createComponent(AnalyticsComponent);
    const component = fixture.componentInstance;
    const http = TestBed.inject(HttpTestingController);

    fixture.detectChanges();
    const firstTotals = [10, 20, 0];
    const firstMap = spyOn(firstTotals, "map").and.callThrough();
    http.expectOne(totalsUrl).flush(firstTotals);
    await fixture.whenStable();

    const firstPoints = "0.00,125.00 333.33,10.00 666.67,240.00";
    expect(component.chartPoints()).toBe(firstPoints);
    fixture.detectChanges();
    fixture.detectChanges();
    expect(component.chartPoints()).toBe(firstPoints);
    expect(firstMap).toHaveBeenCalledTimes(1);

    component.orderTotals.reload();
    TestBed.tick();
    const nextTotals = [20, 10];
    const nextMap = spyOn(nextTotals, "map").and.callThrough();
    http.expectOne(totalsUrl).flush(nextTotals);
    await fixture.whenStable();

    const nextPoints = "0.00,10.00 500.00,125.00";
    expect(component.chartPoints()).toBe(nextPoints);
    fixture.detectChanges();
    fixture.detectChanges();
    expect(component.chartPoints()).toBe(nextPoints);
    expect(nextMap).toHaveBeenCalledTimes(1);
    expect(firstMap).toHaveBeenCalledTimes(1);
    expect(
      (fixture.nativeElement as HTMLElement)
        .querySelector('[data-testid="order-chart"]')
        ?.getAttribute("points"),
    ).toBe(nextPoints);
  });
});
