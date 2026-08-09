import { Component, inject, signal, ViewChild } from '@angular/core';
import { Create } from '../create/create';
import { Edit } from '../edit/edit';
import { TipoPolizaService } from '../../../../core/service/tiposPoliza/tipo-poliza';
import { MessageService } from 'primeng/api';
import { TipoPoliza } from '../../../../models/tipoPoliza/tipo-poliza';
import { ButtonModule } from 'primeng/button';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { DialogModule } from 'primeng/dialog';
import { DividerModule } from 'primeng/divider';
import { ToastModule } from 'primeng/toast';
import { GenericTable } from '../../../../shared/components/generic-table/generic-table';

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
export class TipoPolizas {
  @ViewChild(Create) createComponent!: Create;
  @ViewChild(Edit) editComponent!: Edit;

  private readonly tipoPolizaService = inject(TipoPolizaService);
  private readonly messageService = inject(MessageService);
  public columns = [{ field: 'id', header: 'Id' }, { field: 'nombre' }, { field: 'descripcion' }];
  public data = signal<TipoPoliza[]>([]);
  public visible = false;
  public visibleEdit = false;
  public tipoPolizaParaEditar!: TipoPoliza;

  ngOnInit(): void {
    this.cargarTipoPolizas();
  }

  private cargarTipoPolizas(): void {
    this.tipoPolizaService.getTiposPoliza().subscribe((response) => {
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
    this.cargarTipoPolizas();
  }

  saveEdit() {
    this.editComponent.save();
  }

  isVisibleEdit(tipoPoliza: unknown) {
    const m = tipoPoliza as TipoPoliza;
    this.tipoPolizaParaEditar = m;
    this.visibleEdit = !this.visibleEdit;
  }

  onEdit(): void {
    this.visibleEdit = false;
    this.cargarTipoPolizas();
  }

  onDelete(tipoPoliza: unknown): void {
    const m = tipoPoliza as TipoPoliza;
    // Confirmación antes de eliminar (recomendado usar p-confirmDialog de PrimeNG)
    this.tipoPolizaService.deleteTipoPoliza(m.id).subscribe((response) => {
      this.messageService.add({
        severity: response.code === 200 ? 'success' : 'error',
        summary: response.code === 200 ? 'Eliminado' : 'Error',
        detail: response.message,
      });
      if (response.code === 200) {
        this.cargarTipoPolizas();
      }
    });
  }
}
