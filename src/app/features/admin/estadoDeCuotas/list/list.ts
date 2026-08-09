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
import { EstadocuotaService } from '../../../../core/service/estadoCuota/estado-cuota';
import { EstadoCuota } from '../../../../models/estadoCuota/estadoCuota';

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
export class EstadoCuotas {
  @ViewChild(Create) createComponent!: Create;
  @ViewChild(Edit) editComponent!: Edit;

  private readonly estadoCuotaService = inject(EstadocuotaService);
  private readonly messageService = inject(MessageService);
  public columns = [{ field: 'id', header: 'Id' }, { field: 'nombre' }, { field: 'descripcion' }];
  public data = signal<EstadoCuota[]>([]);
  public visible = false;
  public visibleEdit = false;
  public estadoCuotaParaEditar!: EstadoCuota;

  ngOnInit(): void {
    this.cargarEstadosCuotas();
  }

  private cargarEstadosCuotas(): void {
    this.estadoCuotaService.getAllEstadoCuotas().subscribe((response) => {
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
    this.cargarEstadosCuotas();
  }

  saveEdit() {
    this.editComponent.save();
  }

  isVisibleEdit(estadoCuota: unknown) {
    const m = estadoCuota as EstadoCuota;
    this.estadoCuotaParaEditar = m;
    this.visibleEdit = !this.visibleEdit;
  }

  onEdit(): void {
    this.visibleEdit = false;
    this.cargarEstadosCuotas();
  }

  onDelete(estadoCuota: unknown): void {
    const m = estadoCuota as EstadoCuota;
    this.estadoCuotaService.deleteEstadoCuota(m.id).subscribe((response) => {
      this.messageService.add({
        severity: response.code === 200 ? 'success' : 'error',
        summary: response.code === 200 ? 'Eliminado' : 'Error',
        detail: response.message,
      });
      if (response.code === 200) {
        this.cargarEstadosCuotas();
      }
    });
  }
}
