import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';

export interface InventoryItem {
  id: number;
  name: string;
  emoji: string;
  stock: number;
  minStock: number;
  unit: string;
  category: string;
}

const INVENTORY: InventoryItem[] = [
  { id: 1,  name: 'Café molido',       emoji: '☕', stock: 12,  minStock: 5,  unit: 'kg',   category: 'ingredientes' },
  { id: 2,  name: 'Leche entera',      emoji: '🥛', stock: 8,   minStock: 10, unit: 'lt',   category: 'ingredientes' },
  { id: 3,  name: 'Matcha en polvo',   emoji: '🍵', stock: 3,   minStock: 4,  unit: 'kg',   category: 'ingredientes' },
  { id: 4,  name: 'Boba perlas',       emoji: '🧋', stock: 20,  minStock: 8,  unit: 'kg',   category: 'ingredientes' },
  { id: 5,  name: 'Jarabe de lavanda', emoji: '💜', stock: 6,   minStock: 3,  unit: 'lt',   category: 'ingredientes' },
  { id: 6,  name: 'Crema batida',      emoji: '🍦', stock: 2,   minStock: 5,  unit: 'lt',   category: 'ingredientes' },
  { id: 7,  name: 'Vasos 16oz',        emoji: '🥤', stock: 150, minStock: 50, unit: 'pzs',  category: 'insumos' },
  { id: 8,  name: 'Pajillas negras',   emoji: '🖤', stock: 200, minStock: 80, unit: 'pzs',  category: 'insumos' },
  { id: 9,  name: 'Tapas para vaso',   emoji: '🫙', stock: 40,  minStock: 50, unit: 'pzs',  category: 'insumos' },
  { id: 10, name: 'Servilletas',       emoji: '🗒️', stock: 500, minStock: 100,unit: 'pzs',  category: 'insumos' },
];

@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.page.html',
  styleUrls: ['./inventory.page.scss'],
  standalone: false
})
export class InventoryPage implements OnInit {
  items: InventoryItem[] = [...INVENTORY];
  activeCategory = 'todos';
  searchQuery = '';

  categories = [
    { key: 'todos',        label: 'Todos' },
    { key: 'ingredientes', label: 'Ingredientes' },
    { key: 'insumos',      label: 'Insumos' },
  ];

  constructor(
    private router: Router,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {}

  get filteredItems(): InventoryItem[] {
    return this.items.filter((i) => {
      const matchCat = this.activeCategory === 'todos' || i.category === this.activeCategory;
      const matchSearch = !this.searchQuery ||
        i.name.toLowerCase().includes(this.searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }

  get lowStockCount(): number {
    return this.items.filter((i) => i.stock <= i.minStock).length;
  }

  stockStatus(item: InventoryItem): 'ok' | 'low' | 'critical' {
    const ratio = item.stock / item.minStock;
    if (ratio > 1.5) return 'ok';
    if (ratio >= 1)  return 'low';
    return 'critical';
  }

  stockPercent(item: InventoryItem): number {
    return Math.min(100, Math.round((item.stock / (item.minStock * 2)) * 100));
  }

  async adjustStock(item: InventoryItem) {
    const alert = await this.alertCtrl.create({
      header: `Ajustar stock`,
      subHeader: `${item.emoji} ${item.name}`,
      cssClass: 'mew-alert',
      inputs: [
        {
          name: 'qty',
          type: 'number',
          placeholder: `Stock actual: ${item.stock} ${item.unit}`,
          min: 0,
        },
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Guardar',
          handler: (data) => {
            const val = parseInt(data.qty, 10);
            if (!isNaN(val) && val >= 0) {
              item.stock = val;
              this.showToast(`✓ ${item.name} actualizado a ${val} ${item.unit}`);
            }
          },
        },
      ],
    });
    await alert.present();
  }

  goBack() { this.router.navigateByUrl('/admin'); }

  private async showToast(msg: string) {
    const t = await this.toastCtrl.create({ message: msg, duration: 2000, color: 'success', position: 'top' });
    await t.present();
  }
}