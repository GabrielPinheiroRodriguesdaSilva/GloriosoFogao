import { Component } from '@angular/core';
import { ProductCard } from '../../shared/product-card/product-card';
import { ProductService } from '../../core/services/product.service';
import { Produto } from '../../core/models/product';

@Component({
  selector: 'app-mais-vendidos',
  standalone: true,
  imports: [ProductCard],
  templateUrl: './mais-vendidos.html',
  styleUrl: './mais-vendidos.css',
})
export class MaisVendidos {

  produtos: Produto[] = [];

  constructor(private productService: ProductService) {
    this.productService.list().subscribe(produtos => {
      this.produtos = produtos;
    });
  }

}
