import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-search-bar',
  standalone:true,
  imports: [FormsModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {

  termo = '';

  constructor(
    private router: Router
  ) {}

  buscar() {

    if(this.termo.trim()) {

      this.router.navigate([
        '/categoria',
        this.termo.toLowerCase()
      ]);

    }

  }

}