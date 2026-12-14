import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private userSubject = new BehaviorSubject<User | null>(null);
  user$ = this.userSubject.asObservable();

  constructor() {
    const saved = localStorage.getItem('currentUser');
    if (saved) {
      this.userSubject.next(JSON.parse(saved));
    }
  }

  register(newUser: User): boolean {
    const users = this.getUsers();
    const exists = users.find(u => u.email === newUser.email);
    if (exists) {
      return false;
    }
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    this.setCurrentUser(newUser);
    return true;
  }

  login(email: string, password: string): boolean {
    const users = this.getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      return false;
    }
    this.setCurrentUser(user);
    return true;
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.userSubject.next(null);
  }

  isLoggedIn(): boolean {
    return this.userSubject.value !== null;
  }

  private setCurrentUser(user: User) {
    localStorage.setItem('currentUser', JSON.stringify(user));
    this.userSubject.next(user);
  }

  private getUsers(): User[] {
    const saved = localStorage.getItem('users');
    if (saved) {
      return JSON.parse(saved);
    }
    return [];
  }
}
