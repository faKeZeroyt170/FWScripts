
import { Injectable, signal, computed } from '@angular/core';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  address?: {
    street: string;
    city: string;
    zip: string;
    country: string;
  };
  isAdmin?: boolean;
  registeredAt?: Date;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private userKey = 'fwscripts_user'; // Current session
  private allUsersKey = 'fwscripts_all_users'; // Database mock
  
  currentUser = signal<User | null>(null);
  users = signal<User[]>([]); // Reactive list of all users
  
  isAdmin = computed(() => !!this.currentUser()?.isAdmin);

  constructor() {
    this.loadUser();
    this.loadAllUsers();
  }

  private loadUser() {
    const stored = localStorage.getItem(this.userKey);
    if (stored) {
      try {
        this.currentUser.set(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse user data', e);
        localStorage.removeItem(this.userKey);
      }
    }
  }

  private loadAllUsers() {
    const stored = localStorage.getItem(this.allUsersKey);
    if (stored) {
      this.users.set(JSON.parse(stored));
    }
  }

  getAllUsers(): User[] {
    return this.users();
  }

  private saveUserToDb(user: User) {
    this.users.update(currentUsers => {
      // Check if user already exists to prevent dupes in signal if called incorrectly
      if (currentUsers.find(u => u.id === user.id)) return currentUsers;
      
      const updatedUsers = [...currentUsers, user];
      localStorage.setItem(this.allUsersKey, JSON.stringify(updatedUsers));
      return updatedUsers;
    });
  }

  updateUserAddress(userId: string, address: { street: string, city: string, zip: string, country: string }) {
    const current = this.currentUser();
    
    // 1. Update Current Session
    if (current && current.id === userId) {
      const updatedUser = { ...current, address };
      this.setSession(updatedUser);

      // 2. Update Database Mock
      this.users.update(users => {
        const newUsers = users.map(u => u.id === userId ? updatedUser : u);
        localStorage.setItem(this.allUsersKey, JSON.stringify(newUsers));
        return newUsers;
      });
    }
  }

  deleteUser(id: string) {
    this.users.update(currentUsers => {
      const updatedUsers = currentUsers.filter(u => u.id !== id);
      localStorage.setItem(this.allUsersKey, JSON.stringify(updatedUsers));
      return updatedUsers;
    });
  }

  login(email: string, pass: string): boolean {
    // Admin Login Mock
    if (email === 'admin@fwscripts.com' && pass === 'FWScripts') {
       const user: User = {
         id: 'admin',
         email,
         firstName: 'Adam',
         lastName: 'Admin',
         isAdmin: true
       };
       this.setSession(user);
       return true;
    }
    
    // User Login Mock
    if (email && pass) {
       const users = this.users();
       const existingUser = users.find(u => u.email === email);
       
       if (existingUser) {
         this.setSession(existingUser);
         return true;
       }

       return false; 
    }
    return false;
  }

  register(email: string, pass: string, first: string, last: string): boolean {
    const users = this.users();
    if (users.find(u => u.email === email)) {
      return false; // User exists
    }

    if (email && pass) {
      const user: User = {
        id: 'u-' + Date.now(),
        email,
        firstName: first,
        lastName: last,
        isAdmin: false,
        registeredAt: new Date()
      };
      this.saveUserToDb(user);
      this.setSession(user);
      return true;
    }
    return false;
  }

  logout() {
    this.currentUser.set(null);
    localStorage.removeItem(this.userKey);
  }

  setAdminSession() {
    const user: User = {
         id: 'admin',
         email: 'admin@fwscripts.com',
         firstName: 'Adam',
         lastName: 'Admin',
         isAdmin: true
    };
    this.setSession(user);
  }

  private setSession(user: User) {
    this.currentUser.set(user);
    localStorage.setItem(this.userKey, JSON.stringify(user));
  }
}
