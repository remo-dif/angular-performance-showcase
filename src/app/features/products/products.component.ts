import { NgOptimizedImage } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core";
import { ScrollingModule } from "@angular/cdk/scrolling";
import { FormsModule } from "@angular/forms";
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

  filteredProducts(): Product[] {
    return this.productService.getFilteredProducts(this.searchQuery(), this.selectedCategory());
  }
}
