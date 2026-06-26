import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css'
})
export class Cadastro {

  nome = '';

  email = '';

  senha = '';

  confirmarSenha = '';

  cadastrar() {

  if(this.senha !== this.confirmarSenha) {

    alert('As senhas não coincidem');

    return;

  }

  const usuario = {

    nome: this.nome,

    email: this.email,

    senha: this.senha

  };

  localStorage.setItem(
    'usuario',
    JSON.stringify(usuario)
  );

  alert('Conta criada com sucesso!');
}
}