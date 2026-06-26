import { Component } from '@angular/core';
import { ProductCard } from '../../shared/product-card/product-card';
import { ProductService } from '../../core/services/product.service';
import { Produto } from '../../core/models/product';

@Component({
  selector: 'app-camisas-destaque',
  standalone: true,
  imports: [ProductCard],
  templateUrl: './camisas-destaque.html',
  styleUrl: './camisas-destaque.css',
})
export class CamisasDestaque {

  produtos: Produto[] = [];

  constructor(private productService: ProductService) {
    this.productService.list().subscribe(produtos => {
      this.produtos = produtos.filter(
        produto => produto.categoria?.categoriaNome === 'Camisa'
      );
    });
  }

}
