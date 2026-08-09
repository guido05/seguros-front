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
import { TipoSiniestroService } from '../../../../core/service/tiposSiniestro/tipo-siniestro';
import { TipoSiniestro } from '../../../../models/tipoSiniestro/tipo-siniestro';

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
export class TipoSiniestros {
  @ViewChild(Create) createComponent!: Create;
  @ViewChild(Edit) editComponent!: Edit;

  private readonly tipoSiniestroService = inject(TipoSiniestroService);
  private readonly messageService = inject(MessageService);
  public columns = [{ field: 'id', header: 'Id' }, { field: 'nombre' }, { field: 'descripcion' }];
  public data = signal<TipoSiniestro[]>([]);
  public visible = false;
  public visibleEdit = false;
  public tipoSiniestroParaEditar!: TipoSiniestro;

  ngOnInit(): void {
    this.cargarTipoSiniestro();
  }

  private cargarTipoSiniestro(): void {
    this.tipoSiniestroService.getTiposSiniestro().subscribe((response) => {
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
    this.cargarTipoSiniestro();
  }

  saveEdit() {
    this.editComponent.save();
  }

  isVisibleEdit(tipoSiniestro: unknown) {
    const m = tipoSiniestro as TipoSiniestro;
    this.tipoSiniestroParaEditar = m;
    this.visibleEdit = !this.visibleEdit;
  }

  onEdit(): void {
    this.visibleEdit = false;
    this.cargarTipoSiniestro();
  }

  onDelete(tipoSiniestro: unknown): void {
    const m = tipoSiniestro as TipoSiniestro;
    // Confirmación antes de eliminar (recomendado usar p-confirmDialog de PrimeNG)
    this.tipoSiniestroService.deleteTipoSiniestro(m.id).subscribe((response) => {
      this.messageService.add({
        severity: response.code === 200 ? 'success' : 'error',
        summary: response.code === 200 ? 'Eliminado' : 'Error',
        detail: response.message,
      });
      if (response.code === 200) {
        this.cargarTipoSiniestro();
      }
    });
  }
}
