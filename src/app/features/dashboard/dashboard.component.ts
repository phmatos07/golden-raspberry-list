import { Component } from '@angular/core';
import { AnosMultiplosVencedoresComponent } from './paineis/anos-multiplos-vencedores/anos-multiplos-vencedores.component';
import { IntervaloProdutoresComponent } from './paineis/intervalo-produtores/intervalo-produtores.component';
import { TopEstudiosComponent } from './paineis/top-estudios/top-estudios.component';
import { VencedoresPorAnoComponent } from './paineis/vencedores-por-ano/vencedores-por-ano.component';

@Component({
  selector: 'app-dashboard',
  imports: [
    AnosMultiplosVencedoresComponent,
    TopEstudiosComponent,
    IntervaloProdutoresComponent,
    VencedoresPorAnoComponent,
  ],
  styleUrl: './dashboard.component.scss',
  templateUrl: './dashboard.component.html',
  host: { class: 'dashboard' },
})
export class DashboardComponent {}
