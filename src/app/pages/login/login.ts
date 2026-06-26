import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  email = '';

  senha = '';

  constructor(
    private router: Router
  ) {}

  entrar() {

    const usuario = JSON.parse(
      localStorage.getItem('usuario') || '{}'
    );

    if (
      this.email === usuario.email &&
      this.senha === usuario.senha
    ) {

      alert('Login realizado com sucesso!');

      this.router.navigate(['/']);

    } else {

      alert('E-mail ou senha inválidos!');

    }

  }

}