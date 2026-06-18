import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Cart } from '../../core/services/cart';
import { Router } from '@angular/router';
import { PRODUCTS } from '../../core/data/products';

@Component({
  selector: 'app-produto',
  imports: [],
  templateUrl: './produto.html',
  styleUrl: './produto.css',
})
export class Produto {

  produto: any;

  constructor(
  private route: ActivatedRoute,
  private cart: Cart,
  private router: Router
) {

    const id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.produto = PRODUCTS.find(
      produto => produto.id === id
    );

    

  }

  adicionarCarrinho() {

  this.cart.adicionar(this.produto);

  this.router.navigate([
    '/carrinho'
  ]);

}
}

