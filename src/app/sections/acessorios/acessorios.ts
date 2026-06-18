import { Component } from '@angular/core';
import { ProductCard } from '../../shared/product-card/product-card';

import { PRODUCTS } from '../../core/data/products';

@Component({
  selector: 'app-acessorios',
  imports: [ProductCard],
  templateUrl: './acessorios.html',
  styleUrl: './acessorios.css',
})
export class Acessorios {

  produtos = PRODUCTS.filter(
    produto => produto.categoria === 'acessorios'
  );

}