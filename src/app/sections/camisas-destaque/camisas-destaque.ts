import { Component } from '@angular/core';
import { ProductCard } from '../../shared/product-card/product-card';

import { PRODUCTS } from '../../core/data/products';

@Component({
  selector: 'app-camisas-destaque',
  imports: [ProductCard],
  templateUrl: './camisas-destaque.html',
  styleUrl: './camisas-destaque.css',
})
export class CamisasDestaque {

  produtos = PRODUCTS.filter(
    produto => produto.categoria === 'camisas'
  );

}