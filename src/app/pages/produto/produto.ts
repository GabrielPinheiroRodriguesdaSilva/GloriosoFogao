import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Cart } from '../../core/services/cart';
import { Router } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { Produto as ProdutoModel } from '../../core/models/product';

@Component({
  selector: 'app-produto',
  standalone: true,
  imports: [],
  templateUrl: './produto.html',
  styleUrl: './produto.css',
})
export class Produto {

  produto: ProdutoModel | undefined;

  constructor(
    private route: ActivatedRoute,
    private cart: Cart,
    private router: Router,
    private productService: ProductService
  ) {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.productService.getById(id).subscribe(produto => {
      this.produto = produto;
    });

  }

  adicionarCarrinho() {
    if (!this.produto) {
      return;
    }

    this.cart.adicionar(this.produto);

    this.router.navigate([
      '/carrinho'
    ]);

  }
}

