import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

export interface MetricCard {
  icon: string;
  value: string;
  label: string;
  change: number; // positivo = sube, negativo = baja
  highlight?: string; // 'warning' | 'danger'
}

export interface TopProduct {
  name: string;
  sales: number; // 0-100 para la barra
}

export interface AdminModule {
  icon: string;
  label: string;
  route: string;
}

@Component({
  selector: 'app-admin',
  templateUrl: './admin.page.html',
  styleUrls: ['./admin.page.scss'],
  standalone: false
})
export class AdminPage implements OnInit {
  today = '';
  isLive = true;

  metrics: MetricCard[] = [
    { icon: '💰', value: '$4,820', label: 'Ventas hoy',   change: 12  },
    { icon: '📋', value: '47',     label: 'Pedidos',      change: 8   },
    { icon: '🧾', value: '$102',   label: 'Ticket prom.', change: -3  },
    { icon: '⚠️', value: '3',      label: 'Stock bajo',   change: 0, highlight: 'warning' },
  ];

  topProducts: TopProduct[] = [
    { name: 'Boba Mew',       sales: 92 },
    { name: 'Latte Lunar',    sales: 75 },
    { name: 'Café de Bruja',  sales: 58 },
    { name: 'Frappé Vampiro', sales: 42 },
    { name: 'Matcha Oscuro',  sales: 28 },
  ];

  modules: AdminModule[] = [
    { icon: '📦', label: 'Inventario', route: '/admin/inventory' },
    { icon: '🍽️', label: 'Productos',  route: '/admin/products'  },
    { icon: '👥', label: 'Empleados',  route: '/admin/employees' },
    { icon: '📊', label: 'Reportes',   route: '/admin/reports'   },
  ];

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    const now = new Date();
    this.today = now.toLocaleDateString('es-MX', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  }

  goToModule(route: string) {
    // Por ahora solo navega si la ruta existe, si no muestra un toast
    this.router.navigateByUrl(route).catch(() => {});
  }

  logout() {
    this.auth.logout();
  }

  changeLabel(change: number): string {
    if (change === 0) return '';
    return change > 0 ? `+${change}%` : `${change}%`;
  }

  changeClass(change: number): string {
    if (change > 0) return 'change--up';
    if (change < 0) return 'change--down';
    return '';
  }
}