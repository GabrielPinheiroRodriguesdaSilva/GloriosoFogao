import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductCard } from '../../shared/product-card/product-card';
import { PRODUCTS } from '../../core/data/products';

@Component({
  selector: 'app-categoria',
  standalone: true,
  imports: [ProductCard],
  templateUrl: './categoria.html',
  styleUrl: './categoria.css',
})
export class Categoria {

  categoria = '';
  produtos = PRODUCTS;

  constructor(private route: ActivatedRoute) {

    this.route.paramMap.subscribe(params => {

      this.categoria = params.get('nome') || '';

      this.produtos = PRODUCTS.filter(
        produto => produto.categoria === this.categoria
      );

    });

  }

}