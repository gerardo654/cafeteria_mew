import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';

const USERS_KEY = 'mew_users';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: false
})
export class RegisterPage {
  name = '';
  email = '';
  phone = '';
  password = '';
  confirmPassword = '';
  acceptTerms = false;
  showPassword = false;
  showConfirm = false;
  isLoading = false;

  constructor(
    private router: Router,
    private toastCtrl: ToastController
  ) {}

  async onRegister() {
    // Validaciones
    if (!this.name || !this.email || !this.phone || !this.password || !this.confirmPassword) {
      await this.showToast('Por favor llena todos los campos', 'warning');
      return;
    }
    if (this.password.length < 8) {
      await this.showToast('La contraseña debe tener mínimo 8 caracteres', 'warning');
      return;
    }
    if (this.password !== this.confirmPassword) {
      await this.showToast('Las contraseñas no coinciden', 'danger');
      return;
    }
    if (!this.acceptTerms) {
      await this.showToast('Debes aceptar los términos y condiciones', 'warning');
      return;
    }

    this.isLoading = true;
    await new Promise((r) => setTimeout(r, 900));

    // Verificar si el email ya existe
    const users = JSON.parse(localStorage.getItem(USERS_KEY) ?? '[]');
    const exists = users.find((u: any) => u.email.toLowerCase() === this.email.toLowerCase());

    if (exists) {
      this.isLoading = false;
      await this.showToast('Este correo ya está registrado', 'danger');
      return;
    }

    // Guardar nuevo usuario
    const newUser = {
      name: this.name,
      email: this.email.toLowerCase(),
      phone: this.phone,
      password: this.password,
      role: 'customer',
    };
    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    // Iniciar sesión automáticamente
    const { password: _pw, ...safeUser } = newUser;
    localStorage.setItem('mew_user', JSON.stringify(safeUser));

    this.isLoading = false;
    await this.showToast(`¡Bienvenida, ${this.name}! 🐾`, 'success');
    this.router.navigateByUrl('/home');
  }

  togglePassword() { this.showPassword = !this.showPassword; }
  toggleConfirm()  { this.showConfirm  = !this.showConfirm;  }

  goBack() { this.router.navigateByUrl('/login'); }

  private async showToast(message: string, color: string) {
    const toast = await this.toastCtrl.create({
      message, duration: 2500, color, position: 'top'
    });
    await toast.present();
  }
}