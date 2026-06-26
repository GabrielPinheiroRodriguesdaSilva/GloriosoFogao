import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {

  @Input() produtoId = 0;

  @Input() produtoNome = '';

  @Input() produtoPreco = 0;

  @Input() produtoImagem = '';

}
