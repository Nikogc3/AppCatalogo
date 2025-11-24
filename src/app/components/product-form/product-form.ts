import { Component, Output, EventEmitter} from '@angular/core';
import { Product } from '../../producto.interface';

@Component({
  selector: 'app-product-form',
  standalone: false,
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm {

  public newProduct: Omit<Product, 'id'> = {
    name: '',
    price: 0
  };

  @Output()
  public productCreated = new EventEmitter<Omit<Product, 'id'>>();

  addProduct(): void {
    if (this.newProduct.price > 0) {
      this.productCreated.emit(this.newProduct);
      this.newProduct = { name: '', price: 0 };
    }
  }
}
