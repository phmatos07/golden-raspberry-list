import { Component } from '@angular/core';
import { AnosMultiplosVencedoresComponent } from './paineis/anos-multiplos-vencedores/anos-multiplos-vencedores.component';

@Component({
  selector: 'app-dashboard',
  imports: [AnosMultiplosVencedoresComponent],
  styleUrl: './dashboard.component.scss',
  templateUrl: './dashboard.component.html',
  host: { class: 'dashboard' },
})
export class DashboardComponent {}
