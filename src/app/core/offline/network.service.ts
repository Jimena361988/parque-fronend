import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class NetworkService {

  isOnline(): boolean {
    return navigator.onLine;
  }
}