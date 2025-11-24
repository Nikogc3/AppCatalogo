import { Component, signal } from '@angular/core';
import { Product } from './producto.interface';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})

export class App {
  
  public products: Product[] = [];
  private id = 1;
  
  addProduct(newProduct: Omit<Product, 'id'>): void {
    const productAdd: Product = {
      ...newProduct,
      id: this.id++
    };
    this.products = [...this.products, productAdd];
  }

  deleteProduct(productId: number): void {
    this.products = this.products.filter(p => p.id !== productId);
  }

}
