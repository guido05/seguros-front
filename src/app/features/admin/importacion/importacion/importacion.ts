import { Component, inject } from '@angular/core';
import { ImportacionService } from '../../../../core/service/importacion/importacion';
import { MessageService } from 'primeng/api';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-importacion',
  imports: [CardModule, ButtonModule, ToastModule],
  templateUrl: './importacion.html',
  styleUrl: './importacion.scss',
})
export class Importacion {
  private importacionService = inject(ImportacionService);
  private messageService = inject(MessageService);
  public cargando = false;

  cargarMarcasModelos() {
    this.cargando = true;
    
    this.messageService.add({
      severity: 'info',
      summary: 'Importación iniciada',
      detail: 'La importación ha comenzado. Esto puede tardar unos minutos, puede seguir trabajando tranquilo.',
      life: 6000
    });

    this.importacionService.addMarcasModelos().subscribe({
      next: (response) => {
        this.cargando = false;
        this.messageService.add({
          severity: 'success',
          summary: 'Marcas y modelos cargados correctamente',
          detail: 'Se han cargado las marcas y modelos correctamente',
        });
      },
      error: (error) => {
        this.cargando = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Error al cargar marcas y modelos',
          detail: 'Error al cargar las marcas y modelos',
        });
      },
    });
  }
}
