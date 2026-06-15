import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { AuthService } from '../../services/auth.service';

export interface MenuItem {
  id: number;
  name: string;
  price: number;
  emoji: string;
  category: 'todas' | 'calientes' | 'frias' | 'snacks';
}

const MENU_ITEMS: MenuItem[] = [
  { id: 1,  name: 'Café de Bruja',    price: 52, emoji: '☕', category: 'calientes' },
  { id: 2,  name: 'Latte Lunar',      price: 68, emoji: '🌙', category: 'calientes' },
  { id: 3,  name: 'Americano Oscuro', price: 45, emoji: '🖤', category: 'calientes' },
  { id: 4,  name: 'Chai Gótico',      price: 60, emoji: '💜', category: 'calientes' },
  { id: 5,  name: 'Boba Mew',         price: 75, emoji: '🧋', category: 'frias'     },
  { id: 6,  name: 'Frappé Vampiro',   price: 80, emoji: '🍇', category: 'frias'     },
  { id: 7,  name: 'Té de Medianoche', price: 55, emoji: '🌑', category: 'frias'     },
  { id: 8,  name: 'Limonada Oscura',  price: 50, emoji: '🖤', category: 'frias'     },
  { id: 9,  name: 'Brownie Maldito',  price: 40, emoji: '🍫', category: 'snacks'    },
  { id: 10, name: 'Macarón Morado',   price: 35, emoji: '🟣', category: 'snacks'    },
];

export interface CartItem {
  item: MenuItem;
  qty: number;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false
})
export class HomePage implements OnInit {
  userName = '';
  searchQuery = '';
  activeCategory: string = 'todas';
  cart: CartItem[] = [];

  categories = [
    { key: 'todas',     label: 'Todas' },
    { key: 'calientes', label: 'Bebidas calientes' },
    { key: 'frias',     label: 'Bebidas frías' },
    { key: 'snacks',    label: 'Snacks' },
  ];

  allItems = MENU_ITEMS;

  constructor(
    private auth: AuthService,
    private router: Router,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    const user = this.auth.getCurrentUser();
    this.userName = user?.name ?? 'cliente';

    // Cargar carrito guardado
    const saved = localStorage.getItem('mew_cart');
    if (saved) this.cart = JSON.parse(saved);
  }

  get filteredItems(): MenuItem[] {
    return this.allItems.filter((item) => {
      const matchCat =
        this.activeCategory === 'todas' || item.category === this.activeCategory;
      const matchSearch =
        !this.searchQuery ||
        item.name.toLowerCase().includes(this.searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }

  get cartCount(): number {
    return this.cart.reduce((sum, c) => sum + c.qty, 0);
  }

  get cartTotal(): number {
    return this.cart.reduce((sum, c) => sum + c.item.price * c.qty, 0);
  }

  setCategory(key: string) {
    this.activeCategory = key;
  }

  async addToCart(item: MenuItem) {
    const existing = this.cart.find((c) => c.item.id === item.id);
    if (existing) {
      existing.qty++;
    } else {
      this.cart.push({ item, qty: 1 });
    }
    this.saveCart();

    const toast = await this.toastCtrl.create({
      message: `${item.emoji} ${item.name} agregado al carrito`,
      duration: 1500,
      color: 'secondary',
      position: 'top',
    });
    await toast.present();
  }

  goToCart() {
    this.router.navigateByUrl('/cart');
  }

  logout() {
    this.auth.logout();
  }

  private saveCart() {
    localStorage.setItem('mew_cart', JSON.stringify(this.cart));
  }
}