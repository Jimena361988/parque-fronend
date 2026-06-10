import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SyncService {

  private key = 'offline_data';

  // 🔹 GUARDAR LOCAL
  add(data: any) {
    const list = this.get();
    list.push(data);
    localStorage.setItem(this.key, JSON.stringify(list));
  }

  // 🔹 OBTENER LOCAL
  get(): any[] {
    return JSON.parse(localStorage.getItem(this.key) || '[]');
  }

  // 🔹 LIMPIAR
  clear() {
    localStorage.removeItem(this.key);
  }
}