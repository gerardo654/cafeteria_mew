import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

export interface DaySales {
  day: string;
  amount: number;
}

export interface CategoryStat {
  label: string;
  emoji: string;
  percent: number;
  color: string;
}

@Component({
  selector: 'app-reports',
  templateUrl: './reports.page.html',
  styleUrls: ['./reports.page.scss'],
  standalone: false
})
export class ReportsPage implements OnInit {
  activePeriod = 'semana';
  periods = [
    { key: 'hoy',    label: 'Hoy'    },
    { key: 'semana', label: 'Semana' },
    { key: 'mes',    label: 'Mes'    },
  ];

  summaryCards = [
    { icon: '💰', label: 'Ingresos',       value: '$28,450' },
    { icon: '📋', label: 'Pedidos',        value: '312'     },
    { icon: '🧾', label: 'Ticket prom.',   value: '$91'     },
    { icon: '⭐', label: 'Satisfacción',   value: '4.8'     },
  ];

  weekSales: DaySales[] = [
    { day: 'Lun', amount: 3200 },
    { day: 'Mar', amount: 4100 },
    { day: 'Mié', amount: 3800 },
    { day: 'Jue', amount: 4820 },
    { day: 'Vie', amount: 5200 },
    { day: 'Sáb', amount: 4600 },
    { day: 'Dom', amount: 2730 },
  ];

  categoryStats: CategoryStat[] = [
    { label: 'Bebidas frías',     emoji: '🧋', percent: 42, color: '#e8005a' },
    { label: 'Bebidas calientes', emoji: '☕', percent: 35, color: '#c05af0' },
    { label: 'Snacks',            emoji: '🍫', percent: 23, color: '#2dd36f' },
  ];

  topItems = [
    { name: 'Boba Mew',        emoji: '🧋', qty: 201, revenue: '$15,075' },
    { name: 'Frappé Vampiro',  emoji: '🍇', qty: 166, revenue: '$13,280' },
    { name: 'Latte Lunar',     emoji: '🌙', qty: 118, revenue: '$8,024'  },
    { name: 'Café de Bruja',   emoji: '☕', qty: 142, revenue: '$7,384'  },
    { name: 'Brownie Maldito', emoji: '🍫', qty: 73,  revenue: '$2,920'  },
  ];

  constructor(private router: Router) {}

  ngOnInit() {}

  get maxSale(): number {
    return Math.max(...this.weekSales.map((d) => d.amount));
  }

  barHeight(amount: number): number {
    return Math.round((amount / this.maxSale) * 100);
  }

  goBack() { this.router.navigateByUrl('/admin'); }
}