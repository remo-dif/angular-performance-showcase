export interface ProductImage {
  src: string;
  webpSrcset: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  image: ProductImage;
  description: string;
}
