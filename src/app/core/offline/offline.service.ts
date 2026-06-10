import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class OfflineService {

  private key = 'sync_queue';

  add(item: any) {
    const data = this.getAll();
    data.push(item);
    localStorage.setItem(this.key, JSON.stringify(data));
  }

  getAll() {
    return JSON.parse(localStorage.getItem(this.key) || '[]');
  }

  clear() {
    localStorage.removeItem(this.key);
  }
}