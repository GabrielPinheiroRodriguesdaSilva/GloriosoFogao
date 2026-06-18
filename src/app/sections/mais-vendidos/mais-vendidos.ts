import { Component } from '@angular/core';
import { ProductCard } from '../../shared/product-card/product-card';

import { PRODUCTS } from '../../core/data/products';

@Component({
  selector: 'app-mais-vendidos',
  imports: [ProductCard],
  templateUrl: './mais-vendidos.html',
  styleUrl: './mais-vendidos.css',
})
export class MaisVendidos {

  produtos = PRODUCTS;

}