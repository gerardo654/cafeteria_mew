import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';

export interface Product {
  id: number;
  name: string;
  emoji: string;
  price: number;
  category: string;
  available: boolean;
  sales: number;
}

@Component({
  selector: 'app-products-admin',
  templateUrl: './products.page.html',
  styleUrls: ['./products.page.scss'],
  standalone: false
})
export class ProductsAdminPage implements OnInit {
  products: Product[] = [
    { id: 1,  name: 'Café de Bruja',       emoji: '☕', price: 52, category: 'calientes', available: true,  sales: 142 },
    { id: 2,  name: 'Latte Lunar',          emoji: '🌙', price: 68, category: 'calientes', available: true,  sales: 118 },
    { id: 3,  name: 'Americano Oscuro',     emoji: '🖤', price: 45, category: 'calientes', available: true,  sales: 97  },
    { id: 4,  name: 'Chai Gótico',          emoji: '💜', price: 60, category: 'calientes', available: false, sales: 54  },
    { id: 5,  name: 'Boba Mew',             emoji: '🧋', price: 75, category: 'frias',     available: true,  sales: 201 },
    { id: 6,  name: 'Frappé Vampiro',       emoji: '🍇', price: 80, category: 'frias',     available: true,  sales: 166 },
    { id: 7,  name: 'Té de Medianoche',     emoji: '🌑', price: 55, category: 'frias',     available: true,  sales: 88  },
    { id: 8,  name: 'Limonada Oscura',      emoji: '🖤', price: 50, category: 'frias',     available: false, sales: 32  },
    { id: 9,  name: 'Brownie Maldito',      emoji: '🍫', price: 40, category: 'snacks',    available: true,  sales: 73  },
    { id: 10, name: 'Macarón Morado',       emoji: '🟣', price: 35, category: 'snacks',    available: true,  sales: 59  },
  ];

  activeCategory = 'todos';
  searchQuery = '';

  categories = [
    { key: 'todos',     label: 'Todos'    },
    { key: 'calientes', label: 'Calientes'},
    { key: 'frias',     label: 'Frías'    },
    { key: 'snacks',    label: 'Snacks'   },
  ];

  constructor(
    private router: Router,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {}

  get filteredProducts(): Product[] {
    return this.products.filter((p) => {
      const matchCat = this.activeCategory === 'todos' || p.category === this.activeCategory;
      const matchSearch = !this.searchQuery || p.name.toLowerCase().includes(this.searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }

  toggleAvailable(product: Product) {
    product.available = !product.available;
    this.showToast(`${product.name} ${product.available ? 'activado ✓' : 'desactivado'}`);
  }

  async editPrice(product: Product) {
    const alert = await this.alertCtrl.create({
      header: `Editar precio`,
      subHeader: `${product.emoji} ${product.name}`,
      cssClass: 'mew-alert',
      inputs: [{ name: 'price', type: 'number', placeholder: `Precio actual: $${product.price}`, min: 1 }],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Guardar',
          handler: (d) => {
            const val = parseInt(d.price, 10);
            if (!isNaN(val) && val > 0) {
              product.price = val;
              this.showToast(`✓ Precio actualizado a $${val}`);
            }
          },
        },
      ],
    });
    await alert.present();
  }

  async addProduct() {
    const alert = await this.alertCtrl.create({
      header: 'Nuevo producto',
      cssClass: 'mew-alert',
      inputs: [
        { name: 'name',  type: 'text',   placeholder: 'Nombre del producto' },
        { name: 'price', type: 'number', placeholder: 'Precio ($)'          },
        { name: 'emoji', type: 'text',   placeholder: 'Emoji (ej: ☕)'      },
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Agregar',
          handler: (d) => {
            if (d.name && d.price) {
              this.products.push({
                id: Date.now(), name: d.name, emoji: d.emoji || '🍽️',
                price: parseInt(d.price, 10), category: 'snacks',
                available: true, sales: 0,
              });
              this.showToast(`✓ ${d.name} agregado`);
            }
          },
        },
      ],
    });
    await alert.present();
  }

  goBack() { this.router.navigateByUrl('/admin'); }

  private async showToast(msg: string) {
    const t = await this.toastCtrl.create({ message: msg, duration: 2000, color: 'secondary', position: 'top' });
    await t.present();
  }
}