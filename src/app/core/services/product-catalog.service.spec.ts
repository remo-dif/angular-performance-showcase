import { Product } from "../../domain/products/product.model";
import { ProductCatalogService } from "./product-catalog.service";

describe("ProductCatalogService", () => {
  const catalog = new ProductCatalogService();
  const products: Product[] = [
    {
      id: "1",
      name: "Desk lamp",
      category: "Home",
      description: "Adjustable",
      price: 20,
      stock: 3,
      image: { src: "", webpSrcset: "" },
    },
    {
      id: "2",
      name: "Notebook",
      category: "Books",
      description: "Desk stationery",
      price: 5,
      stock: 9,
      image: { src: "", webpSrcset: "" },
    },
    {
      id: "3",
      name: "Chair",
      category: "Home",
      description: "Oak",
      price: 60,
      stock: 2,
      image: { src: "", webpSrcset: "" },
    },
  ];

  it("searches names, descriptions and categories with a normalized query", () => {
    expect(catalog.searchProducts(products, " DeSK ")).toEqual(
      products.slice(0, 2),
    );
    expect(catalog.searchProducts(products, "books")).toEqual([products[1]]);
    expect(catalog.searchProducts(products, "missing")).toEqual([]);
    expect(catalog.searchProducts(products, " ")).toEqual(products);
  });

  it("filters by category and supports the all-categories option", () => {
    expect(catalog.filterByCategory(products, "Home")).toEqual([
      products[0],
      products[2],
    ]);
    expect(catalog.filterByCategory(products, "all")).toEqual(products);
    expect(catalog.filterByCategory(products, "Sports")).toEqual([]);
  });

  it("returns sorted unique categories", () => {
    expect(catalog.getCategories(products)).toEqual(["Books", "Home"]);
    expect(catalog.getCategories([])).toEqual([]);
  });
});
