import { Component, inject, signal, ViewChild } from '@angular/core';
import { Button, ButtonModule } from 'primeng/button';
import { Toast, ToastModule } from 'primeng/toast';
import { GenericTable } from '../../../../shared/components/generic-table/generic-table';
import { Edit } from '../edit/edit';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { DialogModule } from 'primeng/dialog';
import { DividerModule } from 'primeng/divider';
import { Create } from '../create/create';
import { MessageService } from 'primeng/api';
import { TipoVehiculoService } from '../../../../core/service/tiposVehiculo/tipo-vehiculo';
import { TipoVehiculo } from '../../../../models/tipoVehiculo/tipo-vehiculo';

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
export class TipoVehiculos {
  @ViewChild(Create) createComponent!: Create;
  @ViewChild(Edit) editComponent!: Edit;

  private readonly tipoVehiculoService = inject(TipoVehiculoService);
  private readonly messageService = inject(MessageService);
  public columns = [{ field: 'id', header: 'Id' }, { field: 'nombre' }];
  public data = signal<TipoVehiculo[]>([]);
  public visible = false;
  public visibleEdit = false;
  public tipoVehiculoParaEditar!: TipoVehiculo;

  ngOnInit(): void {
    this.cargarTiposVehiculo();
  }

  private cargarTiposVehiculo(): void {
    this.tipoVehiculoService.getTiposVehiculo().subscribe((response) => {
      return this.data.set(response.data ?? []);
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
    this.cargarTiposVehiculo();
  }

  saveEdit() {
    this.editComponent.save();
  }

  isVisibleEdit(tiposVehiculo: unknown) {
    const t = tiposVehiculo as TipoVehiculo;
    this.tipoVehiculoParaEditar = t;
    this.visibleEdit = !this.visibleEdit;
  }

  onEdit(): void {
    this.visibleEdit = false;
    this.cargarTiposVehiculo();
  }

  onDelete(tipoVehiculo: unknown): void {
    const t = tipoVehiculo as TipoVehiculo;
    // Confirmación antes de eliminar (recomendado usar p-confirmDialog de PrimeNG)
    this.tipoVehiculoService.deleteTipoVehiculo(t.id).subscribe((response) => {
      this.messageService.add({
        severity: response.code === 200 ? 'success' : 'error',
        summary: response.code === 200 ? 'Eliminado' : 'Error',
        detail: response.message,
      });
      if (response.code === 200) {
        this.cargarTiposVehiculo();
      }
    });
  }
}
