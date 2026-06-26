import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductCard } from '../../shared/product-card/product-card';
import { ProductService } from '../../core/services/product.service';
import { Produto } from '../../core/models/product';

@Component({
  selector: 'app-categoria',
  standalone: true,
  imports: [ProductCard],
  templateUrl: './categoria.html',
  styleUrl: './categoria.css',
})
export class Categoria {

  categoria = '';
  produtos: Produto[] = [];

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService
  ) {

    this.route.paramMap.subscribe(params => {

      this.categoria = params.get('nome') || '';

      this.productService.list().subscribe(produtos => {

        this.produtos = produtos.filter(
          produto =>
            produto.categoria.categoriaNome.toLowerCase() ===
            this.categoria.toLowerCase()
        );

      });

    });

  }

}
