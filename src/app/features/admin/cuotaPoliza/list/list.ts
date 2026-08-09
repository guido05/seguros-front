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
import { CuotaPolizaService } from '../../../../core/service/cuotasPoliza/cuota-poliza';
import { MessageService } from 'primeng/api';
import { CuotasPoliza } from '../../../../models/cuotasPoliza/cuotaspoliza';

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
export class CuotaPoliza {
  @ViewChild(Create) createComponent!: Create;
  @ViewChild(Edit) editComponent!: Edit;

  private readonly cuotaPolizaService = inject(CuotaPolizaService);
  private readonly messageService = inject(MessageService);
  public columns = [
    { field: 'id', header: 'Id' },
    { field: 'polizaNroPoliza' },
    { field: 'estadoCuotaNombre' },
    { field: 'monto' },
    { field: 'fechaVencimiento' },
    { field: 'fechaPago' },
  ];
  public data = signal<CuotasPoliza[]>([]);
  public visible = false;
  public visibleEdit = false;
  public cuotasPolizaParaEditar!: CuotasPoliza;

  ngOnInit(): void {
    this.cargarCuotasPolizas();
  }

  private cargarCuotasPolizas(): void {
    this.cuotaPolizaService.getAllCuotasPoliza().subscribe((response) => {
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
    this.cargarCuotasPolizas();
  }

  saveEdit() {
    this.editComponent.save();
  }

  isVisibleEdit(cuotasPoliza: unknown) {
    const m = cuotasPoliza as CuotasPoliza;
    this.cuotasPolizaParaEditar = m;
    this.visibleEdit = !this.visibleEdit;
  }

  onEdit(): void {
    this.visibleEdit = false;
    this.cargarCuotasPolizas();
  }

  onDelete(cuotasPoliza: unknown): void {
    const m = cuotasPoliza as CuotasPoliza;
    // Confirmación antes de eliminar (recomendado usar p-confirmDialog de PrimeNG)
    this.cuotaPolizaService.deleteCuotaPoliza(m.id).subscribe((response) => {
      this.messageService.add({
        severity: response.code === 200 ? 'success' : 'error',
        summary: response.code === 200 ? 'Eliminado' : 'Error',
        detail: response.message,
      });
      if (response.code === 200) {
        this.cargarCuotasPolizas();
      }
    });
  }
}
