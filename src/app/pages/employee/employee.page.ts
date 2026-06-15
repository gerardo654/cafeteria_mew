import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { AuthService } from '../../services/auth.service';

export type OrderStatus = 'recibido' | 'preparacion' | 'listo';

export interface OrderItem {
  name: string;
  emoji: string;
  qty: number;
}

export interface CustomerOrder {
  id: string;
  numId: number;
  customer: string;
  time: string;
  items: OrderItem[];
  status: OrderStatus;
}

const STATUS_LABELS: Record<OrderStatus, string> = {
  recibido:    'Recibido',
  preparacion: 'En preparación',
  listo:       'Listo ✓',
};

const NEXT_STATUS: Record<OrderStatus, OrderStatus | null> = {
  recibido:    'preparacion',
  preparacion: 'listo',
  listo:       null,
};

const DUMMY_ORDERS: CustomerOrder[] = [
  {
    id: 'MEW-2847', numId: 2847,
    customer: 'Ana Oscura',
    time: '10:32',
    status: 'recibido',
    items: [
      { name: 'Café de Bruja',    emoji: '☕', qty: 1 },
      { name: 'Croissant Maldito', emoji: '🥐', qty: 1 },
    ],
  },
  {
    id: 'MEW-2846', numId: 2846,
    customer: 'Víctor Shadows',
    time: '10:28',
    status: 'preparacion',
    items: [
      { name: 'Boba Mew',         emoji: '🧋', qty: 2 },
      { name: 'Galleta de Drácula', emoji: '🍪', qty: 1 },
    ],
  },
  {
    id: 'MEW-2845', numId: 2845,
    customer: 'Luna Morticia',
    time: '10:21',
    status: 'listo',
    items: [
      { name: 'Latte Lunar',       emoji: '🌙', qty: 1 },
      { name: 'Pastel de Terciopelo', emoji: '🎂', qty: 1 },
    ],
  },
  {
    id: 'MEW-2844', numId: 2844,
    customer: 'Damian Nox',
    time: '10:18',
    status: 'preparacion',
    items: [
      { name: 'Frappé Vampiro',   emoji: '🍇', qty: 2 },
    ],
  },
  {
    id: 'MEW-2843', numId: 2843,
    customer: 'Selene Dark',
    time: '10:10',
    status: 'recibido',
    items: [
      { name: 'Americano Oscuro', emoji: '🖤', qty: 1 },
      { name: 'Brownie Maldito',  emoji: '🍫', qty: 2 },
    ],
  },
];

@Component({
  selector: 'app-employee',
  templateUrl: './employee.page.html',
  styleUrls: ['./employee.page.scss'],
  standalone: false
})
export class EmployeePage implements OnInit, OnDestroy {
  orders: CustomerOrder[] = [];
  userName = '';
  isOnline = true;
  private refreshTimer: any;

  statusLabels = STATUS_LABELS;

  constructor(
    private auth: AuthService,
    private router: Router,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    const user = this.auth.getCurrentUser();
    this.userName = user?.name ?? 'Empleado';
    this.loadOrders();

    // Refrescar cada 30s para simular nuevos pedidos
    this.refreshTimer = setInterval(() => this.loadOrders(), 30000);
  }

  ngOnDestroy() {
    if (this.refreshTimer) clearInterval(this.refreshTimer);
  }

  loadOrders() {
    // Combinar pedidos reales (localStorage) con dummy
    const stored: any[] = JSON.parse(localStorage.getItem('mew_orders') ?? '[]');

    const realOrders: CustomerOrder[] = stored.map((o, i) => ({
      id: `MEW-${String(o.id).slice(-4)}`,
      numId: o.id,
      customer: 'Cliente App',
      time: new Date(o.date).toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' }),
      items: o.items.map((c: any) => ({
        name:  c.item.name,
        emoji: c.item.emoji,
        qty:   c.qty,
      })),
      status: o.status ?? 'recibido',
    }));

    // Mezclar reales primero, luego dummy (evitar duplicados por id)
    const realIds = new Set(realOrders.map((o) => o.id));
    const filtered = DUMMY_ORDERS.filter((o) => !realIds.has(o.id));
    this.orders = [...realOrders, ...filtered];
  }

  // ── Contadores ────────────────────────────────
  count(status: OrderStatus): number {
    return this.orders.filter((o) => o.status === status).length;
  }

  // ── Cambiar estado ────────────────────────────
  async advanceStatus(order: CustomerOrder) {
    const next = NEXT_STATUS[order.status];
    if (!next) return;

    order.status = next;
    this.syncToStorage(order);

    const toast = await this.toastCtrl.create({
      message: `${order.id} → ${STATUS_LABELS[next]}`,
      duration: 1800,
      color: next === 'listo' ? 'success' : 'secondary',
      position: 'top',
    });
    await toast.present();
  }

  nextLabel(status: OrderStatus): string {
    const next = NEXT_STATUS[status];
    return next ? `Cambiar estado → ${STATUS_LABELS[next]}` : '✓ Completado';
  }

  isCompleted(status: OrderStatus): boolean {
    return status === 'listo';
  }

  // ── Navegación ────────────────────────────────
  logout() {
    this.auth.logout();
  }

  // ── Sync ──────────────────────────────────────
  private syncToStorage(updated: CustomerOrder) {
    const stored: any[] = JSON.parse(localStorage.getItem('mew_orders') ?? '[]');
    const idx = stored.findIndex((o) => `MEW-${String(o.id).slice(-4)}` === updated.id);
    if (idx !== -1) {
      stored[idx].status = updated.status;
      localStorage.setItem('mew_orders', JSON.stringify(stored));
    }
  }
}