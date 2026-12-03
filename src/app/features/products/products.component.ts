import { NgOptimizedImage } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject, signal, ViewChild } from "@angular/core";
import { CdkVirtualScrollViewport, ScrollingModule } from "@angular/cdk/scrolling";
import { FormsModule } from "@angular/forms";
import { filter, take } from "rxjs";
import { Product, ProductService } from "../../core/services/product.service";

@Component({
  selector: "app-products",
  imports: [FormsModule, NgOptimizedImage, ScrollingModule],
  changeDetection: ChangeDetectionStrategy.Default,
  templateUrl: "./products.component.html",
  styleUrl: "./products.component.scss",
})
export class ProductsComponent {
  readonly productService = inject(ProductService);

  // State management with signals
  readonly searchQuery = signal("");
  readonly selectedCategory = signal("all");

  readonly categories = this.productService.categories;
  readonly productItemSize = 176;

  @ViewChild(CdkVirtualScrollViewport)
  private viewport?: CdkVirtualScrollViewport;

  filteredProducts(): Product[] {
    return this.productService.getFilteredProducts(this.searchQuery(), this.selectedCategory());
  }

  updateSearchQuery(query: string): void {
    this.searchQuery.set(query);
    this.viewport?.scrollToIndex(0);
  }

  updateCategory(category: string): void {
    this.selectedCategory.set(category);
    this.viewport?.scrollToIndex(0);
  }

  onProductKeydown(event: KeyboardEvent, index: number): void {
    if (event.key !== "Tab" || !this.viewport) return;

    const range = this.viewport.getRenderedRange();
    const direction = event.shiftKey ? -1 : 1;
    const nextIndex = index + direction;
    const crossesRenderedRange = direction > 0
      ? index >= range.end - 1
      : index <= range.start;

    if (!crossesRenderedRange || nextIndex < 0 || nextIndex >= this.filteredProducts().length) return;

    event.preventDefault();
    const viewport = this.viewport;
    viewport.renderedRangeStream.pipe(
      filter(nextRange => nextIndex >= nextRange.start && nextIndex < nextRange.end),
      take(1),
    ).subscribe(() => {
      requestAnimationFrame(() => {
        viewport.elementRef.nativeElement
          .querySelector<HTMLButtonElement>(`[data-product-index="${nextIndex}"] button`)
          ?.focus();
      });
    });
    viewport.scrollToIndex(nextIndex);
  }
}
