import { Routes } from '@angular/router';
import { Cadastro } from './pages/cadastro/cadastro';
import { Home } from './pages/home/home';
import { Produto } from './pages/produto/produto';
import { Carrinho } from './pages/carrinho/carrinho';
import { Categoria } from './pages/categoria/categoria';
import { Login } from './pages/login/login';


export const routes: Routes = [

  {
    path: '',
    component: Home
  },
 
  {
    path: 'produto/:id',
    component: Produto
  },
  
  {
  path: 'carrinho',
  component: Carrinho
  },
  
  {
  path: 'categoria/:nome',
  component: Categoria
},
{
  path: 'login',
  component: Login
},
{
  path: 'cadastro',
  component: Cadastro
}

];