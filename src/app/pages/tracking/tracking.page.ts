import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';

export type OrderStatus = 'recibido' | 'preparacion' | 'listo';

export interface OrderStep {
  key: OrderStatus;
  label: string;
  emoji: string;
}

export interface TrackedOrder {
  id: string;
  items: { item: { name: string; price: number; emoji: string }; qty: number }[];
  total: number;
  notes: string;
  date: string;
  status: OrderStatus;
}

const STEPS: OrderStep[] = [
  { key: 'recibido', label: 'Recibido', emoji: '✓' },
  { key: 'preparacion', label: 'En preparación', emoji: '☕' },
  { key: 'listo', label: 'Listo para\nrecoger', emoji: '✓' },
];

const STATUS_MESSAGES: Record<OrderStatus, { title: string; subtitle: string }> = {
  recibido: { title: 'Pedido recibido', subtitle: 'Estamos procesando tu orden' },
  preparacion: { title: 'En preparación', subtitle: 'El barista está trabajando' },
  listo: { title: '¡Listo para recoger!', subtitle: 'Tu pedido te espera 🐾' },
};

@Component({
  selector: 'app-tracking',
  templateUrl: './tracking.page.html',
  styleUrls: ['./tracking.page.scss'],
  standalone: false
})
export class TrackingPage implements OnInit, OnDestroy {
  order: TrackedOrder | null = null;
  steps = STEPS;
  estimatedTime = '8–12 MIN';
  private simulationTimer: any;

  constructor(private router: Router) { }

  ngOnInit() {
    this.loadOrder();
    this.simulateProgress();
  }

  ngOnDestroy() {
    if (this.simulationTimer) clearTimeout(this.simulationTimer);
  }
  get currentStatus(): { title: string; subtitle: string } {
    if (!this.order) return { title: '', subtitle: '' };
    return STATUS_MESSAGES[this.order.status] ?? STATUS_MESSAGES['recibido'];
  }

  loadOrder() {
    const orders = JSON.parse(localStorage.getItem('mew_orders') ?? '[]');
    if (orders.length > 0) {
      const last = orders[orders.length - 1];
      this.order = {
        ...last,
        id: `MEW-${String(last.id).slice(-4)}`,
        status: last.status ?? 'recibido',
      };
    } else {
      // Orden dummy si no hay ninguna
      this.order = {
        id: 'MEW-2847',
        items: [
          { item: { name: 'Café de Bruja', price: 52, emoji: '☕' }, qty: 1 },
          { item: { name: 'Latte Lunar', price: 68, emoji: '🌙' }, qty: 1 },
        ],
        total: 120,
        notes: '',
        date: new Date().toISOString(),
        status: 'preparacion',
      };
    }
  }

  // Simula avance de estado para demo
  simulateProgress() {
    if (!this.order) return;

    if (this.order.status === 'recibido') {
      this.simulationTimer = setTimeout(() => {
        if (this.order) {
          this.order.status = 'preparacion';
          this.estimatedTime = '8–12 MIN';
          this.updateStoredStatus('preparacion');
        }
      }, 4000);
    }

    if (this.order.status === 'preparacion') {
      this.simulationTimer = setTimeout(() => {
        if (this.order) {
          this.order.status = 'listo';
          this.estimatedTime = '¡Ya está!';
          this.updateStoredStatus('listo');
        }
      }, 10000);
    }
  }

  get currentEmoji(): string {
    const map: Record<OrderStatus, string> = {
      recibido: '📋',
      preparacion: '☕',
      listo: '🎉',
    };
    return this.order ? map[this.order.status] : '📋';
  }

  stepState(stepKey: OrderStatus): 'done' | 'active' | 'pending' {
    const order: OrderStatus[] = ['recibido', 'preparacion', 'listo'];
    const current = order.indexOf(this.order?.status ?? 'recibido');
    const step = order.indexOf(stepKey);
    if (step < current) return 'done';
    if (step === current) return 'active';
    return 'pending';
  }

  get orderTotal(): number {
    return this.order?.total ?? 0;
  }

  get orderItems() {
    return this.order?.items ?? [];
  }

  goBack() {
    this.router.navigateByUrl('/home');
  }

  private updateStoredStatus(status: OrderStatus) {
    const orders = JSON.parse(localStorage.getItem('mew_orders') ?? '[]');
    if (orders.length > 0) {
      orders[orders.length - 1].status = status;
      localStorage.setItem('mew_orders', JSON.stringify(orders));
    }
  }
}