import { CommonModule } from '@angular/common';
import { Component, inject, signal, ViewChild } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DialogModule } from 'primeng/dialog';
import { DividerModule } from 'primeng/divider';
import { ToastModule } from 'primeng/toast';
import { GenericTable } from '../../../../shared/components/generic-table/generic-table';
import { Create } from '../create/create';
import { Edit } from '../edit/edit';
import { MessageService } from 'primeng/api';
import { EstadoSiniestroService } from '../../../../core/service/estadoSiniestro/estado-siniestro';
import { EstadoSiniestro } from '../../../../models/estadoSiniestro/estadoSiniestro';

@Component({
  selector: 'app-list',
  imports: [
    CommonModule,
    GenericTable,
    CardModule,
    ToastModule,
    ButtonModule,
    DividerModule,
    DialogModule,
    Create,
    Edit,
  ],
  templateUrl: './list.html',
  styleUrl: './list.scss',
})
export class EstadoSiniestros {
  @ViewChild(Create) createComponent!: Create;
  @ViewChild(Edit) editComponent!: Edit;

  private readonly estadoSiniestroService = inject(EstadoSiniestroService);
  private readonly messageService = inject(MessageService);
  public columns = [{ field: 'id', header: 'Id' }, { field: 'nombre' }, { field: 'descripcion' }];
  public data = signal<EstadoSiniestro[]>([]);
  public visible = false;
  public visibleEdit = false;
  public estadoSiniestroParaEditar!: EstadoSiniestro;

  ngOnInit(): void {
    this.cargarEstadoSiniestro();
  }

  private cargarEstadoSiniestro(): void {
    this.estadoSiniestroService.getAllEstadoSiniestros().subscribe((response) => {
      this.data.set(response.data ?? []);
    });
  }

  isVisible() {
    this.visible = !this.visible;
  }

  save(): void {
    this.createComponent.save();
  }

  onCreated(): void {
    this.visible = false;
    this.cargarEstadoSiniestro();
  }

  saveEdit() {
    this.editComponent.save();
  }

  isVisibleEdit(estadoSiniestro: unknown) {
    const m = estadoSiniestro as EstadoSiniestro;
    this.estadoSiniestroParaEditar = m;
    this.visibleEdit = !this.visibleEdit;
  }

  onEdit(): void {
    this.visibleEdit = false;
    this.cargarEstadoSiniestro();
  }

  onDelete(estadoSiniestro: unknown): void {
    const m = estadoSiniestro as EstadoSiniestro;
    // Confirmación antes de eliminar (recomendado usar p-confirmDialog de PrimeNG)
    this.estadoSiniestroService.deleteEstadoSiniestro(m.id).subscribe((response) => {
      this.messageService.add({
        severity: response.code === 200 ? 'success' : 'error',
        summary: response.code === 200 ? 'Eliminado' : 'Error',
        detail: response.message,
      });
      if (response.code === 200) {
        this.cargarEstadoSiniestro();
      }
    });
  }
}
