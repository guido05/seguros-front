import { CommonModule } from '@angular/common';
import { Component, inject, signal, ViewChild } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ToastModule } from 'primeng/toast';
import { DividerModule } from 'primeng/divider';
import { DialogModule } from 'primeng/dialog';
import { GenericTable } from '../../../../shared/components/generic-table/generic-table';
import { Create } from '../create/create';
import { Edit } from '../edit/edit';
import { MessageService } from 'primeng/api';
import { VehiculoService } from '../../../../core/service/vehiculo/vehiculo';
import { Cliente } from '../../../../models/clientes/cliente';
import { Vehiculo } from '../../../../models/vehiculo/vehiculo';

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
export class Vehiculos {
  @ViewChild(Create) createComponent!: Create;
  @ViewChild(Edit) editComponent!: Edit;

  private readonly vehiculoService = inject(VehiculoService);
  private readonly messageService = inject(MessageService);
  public columns = [
    { field: 'id', header: 'Id' },
    { field: 'marca' },
    { field: 'modelo' },
    { field: 'anio' },
    { field: 'patente' },
  ];
  public data = signal<Vehiculo[]>([]);
  public visible = false;
  public visibleEdit = false;
  public vehiculoParaEditar!: Vehiculo;

  ngOnInit(): void {
    this.cargarVehiculoes();
  }

  private cargarVehiculoes(): void {
    this.vehiculoService.getVehiculos().subscribe((response) => {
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
    this.cargarVehiculoes();
  }

  saveEdit() {
    this.editComponent.save();
  }

  isVisibleEdit(vehiculo: unknown) {
    const m = vehiculo as Vehiculo;
    this.vehiculoParaEditar = m;
    this.visibleEdit = !this.visibleEdit;
  }

  onEdit(): void {
    this.visibleEdit = false;
    this.cargarVehiculoes();
  }

  onDelete(vehiculo: unknown): void {
    const m = vehiculo as Vehiculo;
    // Confirmación antes de eliminar (recomendado usar p-confirmDialog de PrimeNG)
    this.vehiculoService.deleteVehiculo(m.id).subscribe((response) => {
      this.messageService.add({
        severity: response.code === 200 ? 'success' : 'error',
        summary: response.code === 200 ? 'Eliminado' : 'Error',
        detail: response.message,
      });
      if (response.code === 200) {
        this.cargarVehiculoes();
      }
    });
  }
}
