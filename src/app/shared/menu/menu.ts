import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SearchBar } from '../search-bar/search-bar';
import { Cart } from '../../core/services/cart';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [RouterLink, SearchBar],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {

  quantidade = 0;

  constructor(
    private cart: Cart
  ) {}

  ngDoCheck() {
    this.quantidade =
      this.cart.quantidade();
  }

}