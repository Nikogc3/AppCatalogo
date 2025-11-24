import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../producto.interface';

@Component({
  selector: 'app-product-list',
  standalone: false,
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {

  @Input()
  public products: Product[] = [];

  @Output()
  public productDeleted = new EventEmitter<number>();

  deleteProduct(productId: number): void {
    this.productDeleted.emit(productId);
  }
}
