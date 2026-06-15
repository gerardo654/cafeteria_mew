import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';

export interface Employee {
  id: number;
  name: string;
  emoji: string;
  role: string;
  shift: string;
  status: 'activo' | 'descanso' | 'inactivo';
  ordersToday: number;
}

@Component({
  selector: 'app-employees-admin',
  templateUrl: './employees.page.html',
  styleUrls: ['./employees.page.scss'],
  standalone: false
})
export class EmployeesPage implements OnInit {
  employees: Employee[] = [
    { id: 1, name: 'Morgana Black',   emoji: '🧙', role: 'Barista',   shift: 'Mañana',  status: 'activo',   ordersToday: 34 },
    { id: 2, name: 'Draco Noche',     emoji: '🧛', role: 'Barista',   shift: 'Tarde',   status: 'activo',   ordersToday: 28 },
    { id: 3, name: 'Lilith Dusk',     emoji: '🌙', role: 'Cajera',    shift: 'Mañana',  status: 'descanso', ordersToday: 15 },
    { id: 4, name: 'Salem Crow',      emoji: '🐦', role: 'Barista',   shift: 'Noche',   status: 'inactivo', ordersToday: 0  },
    { id: 5, name: 'Vesper Moon',     emoji: '⭐', role: 'Supervisor', shift: 'Mañana', status: 'activo',   ordersToday: 47 },
  ];

  activeFilter = 'todos';
  filters = [
    { key: 'todos',    label: 'Todos'    },
    { key: 'activo',   label: 'Activos'  },
    { key: 'descanso', label: 'Descanso' },
    { key: 'inactivo', label: 'Inactivos'},
  ];

  constructor(
    private router: Router,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {}

  get filteredEmployees(): Employee[] {
    return this.employees.filter(
      (e) => this.activeFilter === 'todos' || e.status === this.activeFilter
    );
  }

  get activeCount(): number  { return this.employees.filter(e => e.status === 'activo').length; }
  get restCount(): number    { return this.employees.filter(e => e.status === 'descanso').length; }
  get inactiveCount(): number { return this.employees.filter(e => e.status === 'inactivo').length; }

  async changeStatus(emp: Employee) {
    const alert = await this.alertCtrl.create({
      header: `${emp.emoji} ${emp.name}`,
      subHeader: 'Cambiar estado',
      cssClass: 'mew-alert',
      buttons: [
        { text: '🟢 Activo',   handler: () => { emp.status = 'activo';   this.showToast(`${emp.name} → Activo`);   } },
        { text: '🟡 Descanso', handler: () => { emp.status = 'descanso'; this.showToast(`${emp.name} → Descanso`); } },
        { text: '🔴 Inactivo', handler: () => { emp.status = 'inactivo'; this.showToast(`${emp.name} → Inactivo`); } },
        { text: 'Cancelar', role: 'cancel' },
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