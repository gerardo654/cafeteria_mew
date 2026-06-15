import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';

const DUMMY_USERS = [
  { email: 'admin@mew.com', password: '123456', role: 'admin', name: 'Administrador' },
  { email: 'empleado@mew.com', password: '123456', role: 'employee', name: 'Empleado Mew' },
  { email: 'cliente@mew.com', password: '123456', role: 'customer', name: 'Cliente Mew' },
];

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage {
  email = '';
  password = '';
  showPassword = false;
  isLoading = false;

  constructor(
    private router: Router,
    private toastCtrl: ToastController
  ) { }

  async onLogin() {
    if (!this.email || !this.password) {
      await this.showToast('Por favor llena todos los campos', 'warning');
      return;
    }

    this.isLoading = true;
    await new Promise((r) => setTimeout(r, 800));

    const user = DUMMY_USERS.find(
      (u) => u.email === this.email.toLowerCase() && u.password === this.password
    );

    this.isLoading = false;

    if (user) {
      localStorage.setItem('mew_user', JSON.stringify(user));
      await this.showToast(`¡Bienvenido, ${user.name}! 🐾`, 'success');

      // Redirigir según rol
      if (user.role === 'admin') {
        this.router.navigateByUrl('/admin');
      } else if (user.role === 'employee') {
        this.router.navigateByUrl('/employee');
      } else {
        this.router.navigateByUrl('/home');
      }
    } else {
      await this.showToast('Correo o contraseña incorrectos', 'danger');
    }
  }

  onEmployeeAccess() {
    this.email = 'empleado@mew.com';
    this.password = '123456';
  }

  onRegister() {
    this.router.navigateByUrl('/register');
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  private async showToast(message: string, color: string) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 2000,
      color,
      position: 'top',
    });
    await toast.present();
  }
}