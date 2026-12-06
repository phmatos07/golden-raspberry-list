import { Component } from '@angular/core';
import { AnosMultiplosVencedoresComponent } from './paineis/anos-multiplos-vencedores/anos-multiplos-vencedores.component';
import { TopEstudiosComponent } from './paineis/top-estudios/top-estudios.component';

@Component({
  selector: 'app-dashboard',
  imports: [AnosMultiplosVencedoresComponent, TopEstudiosComponent],
  styleUrl: './dashboard.component.scss',
  templateUrl: './dashboard.component.html',
  host: { class: 'dashboard' },
})
export class DashboardComponent {}
