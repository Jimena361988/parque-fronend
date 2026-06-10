import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { ApiService } from '../../core/services/api.service';
import { SyncService } from '../../core/services/sync.service';

@Component({
  selector: 'app-sync',
  standalone: true,
  imports: [JsonPipe],
  template: `
    <div class="p-6">
      <h2 class="text-xl font-bold mb-4">Sincronización Offline</h2>

      <button
        class="bg-blue-600 text-white p-2"
        (click)="syncNow()">
        Sincronizar
      </button>

      <div class="mt-4">
        <h3 class="font-bold">Datos offline:</h3>
        <pre>{{ data | json }}</pre>
      </div>
    </div>
  `
})
export class SyncComponent {

  data: any[] = [];

  constructor(
    private sync: SyncService,
    private api: ApiService
  ) {
    this.data = this.sync.get();
  }

  syncNow() {
    this.api.createBeneficiario(this.data)
      .subscribe(() => {
        this.sync.clear();
        this.data = [];
        alert('Sincronizado correctamente');
      });
  }
}