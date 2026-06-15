import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';

export interface CartItem {
  item: {
    id: number;
    name: string;
    price: number;
    emoji: string;
  };
  qty: number;
}

@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
  standalone: false
})
export class CartPage implements OnInit {
  cart: CartItem[] = [];
  notes = '';
  isConfirming = false;

  constructor(
    private router: Router,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    this.loadCart();
  }

  ionViewWillEnter() {
    // Recargar al volver del menú
    this.loadCart();
  }

  loadCart() {
    const saved = localStorage.getItem('mew_cart');
    this.cart = saved ? JSON.parse(saved) : [];
  }

  get cartCount(): number {
    return this.cart.reduce((sum, c) => sum + c.qty, 0);
  }

  get subtotal(): number {
    return this.cart.reduce((sum, c) => sum + c.item.price * c.qty, 0);
  }

  get isEmpty(): boolean {
    return this.cart.length === 0;
  }

  increment(cartItem: CartItem) {
    cartItem.qty++;
    this.saveCart();
  }

  decrement(cartItem: CartItem) {
    if (cartItem.qty > 1) {
      cartItem.qty--;
    } else {
      this.cart = this.cart.filter((c) => c.item.id !== cartItem.item.id);
    }
    this.saveCart();
  }

  remove(cartItem: CartItem) {
    this.cart = this.cart.filter((c) => c.item.id !== cartItem.item.id);
    this.saveCart();
  }

  async confirmOrder() {
    if (this.isEmpty) return;

    this.isConfirming = true;
    await new Promise((r) => setTimeout(r, 1000));
    this.isConfirming = false;

    // Guardar pedido en historial dummy
    const order = {
      id: Date.now(),
      items: [...this.cart],
      notes: this.notes,
      total: this.subtotal,
      date: new Date().toISOString(),
      status: 'en preparación',
    };
    const history = JSON.parse(localStorage.getItem('mew_orders') ?? '[]');
    history.push(order);
    localStorage.setItem('mew_orders', JSON.stringify(history));

    // Limpiar carrito
    this.cart = [];
    this.notes = '';
    this.saveCart();

    const alert = await this.alertCtrl.create({
      header: '¡Pedido confirmado! 🐾',
      message: `Tu pedido está en preparación.\nTiempo estimado: 15–20 min`,
      cssClass: 'mew-alert',
      buttons: [
        {
          text: 'Seguir pedido',
          handler: () => this.router.navigateByUrl('/tracking'),
        },
      ],
    });
    await alert.present();
  }

  goBack() {
    this.router.navigateByUrl('/home');
  }

  private saveCart() {
    localStorage.setItem('mew_cart', JSON.stringify(this.cart));
  }
}