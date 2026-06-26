import { Component } from '@angular/core';
import { Cart } from '../../core/services/cart';


@Component({
  selector: 'app-carrinho',
  standalone:true,
  imports: [],
  templateUrl: './carrinho.html',
  styleUrl: './carrinho.css',
})
export class Carrinho {

  produtos: any[] = [];

  total = 0;

  constructor(
    private cart: Cart
  ) {

    this.produtos =
      this.cart.listar();

    this.calcularTotal();

  }

  calcularTotal() {

    this.total = this.produtos.reduce(

      (soma, produto) =>

        soma + produto.produtoPreco,

      0

    );



  }


  remover(id: number) {

  this.cart.remover(id);

  this.produtos = this.cart.listar();

  this.calcularTotal();

}
}
