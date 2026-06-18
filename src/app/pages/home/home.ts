import { Component } from '@angular/core';

import { Banner } from '../../shared/banner/banner';
import { CamisasDestaque } from '../../sections/camisas-destaque/camisas-destaque';
import { MaisVendidos } from '../../sections/mais-vendidos/mais-vendidos';
import { Acessorios } from '../../sections/acessorios/acessorios';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    Banner,
    CamisasDestaque,
    MaisVendidos,
    Acessorios
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}