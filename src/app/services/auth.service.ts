import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

export interface MewUser {
  email: string;
  name: string;
  role: 'admin' | 'employee' | 'customer';
}

@Injectable({ providedIn: 'root' })
export class AuthService {

  constructor(private router: Router) {}

  getCurrentUser(): MewUser | null {
    const raw = localStorage.getItem('mew_user');
    return raw ? JSON.parse(raw) : null;
  }

  isLoggedIn(): boolean {
    return !!this.getCurrentUser();
  }

  logout(): void {
    localStorage.removeItem('mew_user');
    this.router.navigateByUrl('/login');
  }
}