import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../services/dashboard';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  totales: any = null;
  productosBajoStock: any[] = [];
  ordenesPorMes: any[] = [];
  isLoading = true;
  error: string | null = null;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
  const token = localStorage.getItem('token');
  if (!token) {
    return;
  }
  this.loadDashboard();
  }

  loadDashboard() {
  this.isLoading = true;
  this.dashboardService.getDashboard().subscribe({
    next: (res: any) => {
      this.totales = res.totales;
      this.productosBajoStock = res.productos_bajo_stock;
      this.ordenesPorMes = res.ordenes_por_mes;
      this.isLoading = false;
    },
    error: (err: any) => {
      this.error = 'No se pudo cargar el dashboard';
      this.isLoading = false;
    }
  });
  }

  get maxOrdenes(): number {
    if (!this.ordenesPorMes || this.ordenesPorMes.length === 0) {
      return 0;
    }
    return Math.max(...this.ordenesPorMes.map((o: any) => Number(o.total)));
  }
}
