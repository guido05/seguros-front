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
import { TipoSeguroService } from '../../../../core/service/tiposSeguro/tipo-seguro';
import { GetByIdTipoSeguro, TipoSeguro } from '../../../../models/tipoSeguro/tipo-seguro';
import { MessageService } from 'primeng/api';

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
export class TipoSeguros {
  @ViewChild(Create) createComponent!: Create;
  @ViewChild(Edit) editComponent!: Edit;

  private readonly tipoSeguroService = inject(TipoSeguroService);
  private readonly messageService = inject(MessageService);
  public columns = [
    { field: 'id', header: 'Id' },
    { field: 'tipoVehiculo.nombre', header: 'Tipo de Vehículo' },
    { field: 'tipoCobertura.nombre', header: 'Tipo de Cobertura' },
    { field: 'tipoCobertura.descripcion', header: 'Descripción de Cobertura' },
  ];
  public data = signal<TipoSeguro[]>([]);
  public visible = false;
  public visibleEdit = false;
  public tipoSeguroParaEditar!: GetByIdTipoSeguro;

  ngOnInit(): void {
    this.cargarTipoSeguros();
  }

  private cargarTipoSeguros(): void {
    this.tipoSeguroService.getTiposSeguro().subscribe((response) => {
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
    this.cargarTipoSeguros();
  }

  saveEdit() {
    this.editComponent.save();
  }

  isVisibleEdit(tipoSeguro: unknown) {
    const m = tipoSeguro as GetByIdTipoSeguro;
    this.tipoSeguroParaEditar = m;
    this.visibleEdit = !this.visibleEdit;
  }

  onEdit(): void {
    this.visibleEdit = false;
    this.cargarTipoSeguros();
  }

  onDelete(tipoSeguro: unknown): void {
    const m = tipoSeguro as TipoSeguro;
    // Confirmación antes de eliminar (recomendado usar p-confirmDialog de PrimeNG)
    this.tipoSeguroService.deleteTipoSeguro(m.id).subscribe((response) => {
      this.messageService.add({
        severity: response.code === 200 ? 'success' : 'error',
        summary: response.code === 200 ? 'Eliminado' : 'Error',
        detail: response.message,
      });
      if (response.code === 200) {
        this.cargarTipoSeguros();
      }
    });
  }
}
