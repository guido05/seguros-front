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
import { EstadoPolizaService } from '../../../../core/service/estadoPoliza/estado-poliza';
import { EstadoPoliza } from '../../../../models/estadoPoliza/estadoPoliza';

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
export class EstadoPolizas {
  @ViewChild(Create) createComponent!: Create;
  @ViewChild(Edit) editComponent!: Edit;

  private readonly estadoPolizaService = inject(EstadoPolizaService);
  private readonly messageService = inject(MessageService);
  public columns = [{ field: 'id', header: 'Id' }, { field: 'nombre' }, { field: 'descripcion' }];
  public data = signal<EstadoPoliza[]>([]);
  public visible = false;
  public visibleEdit = false;
  public estadoPolizaParaEditar!: EstadoPoliza;

  ngOnInit(): void {
    this.cargarEstadoPoliza();
  }

  private cargarEstadoPoliza(): void {
    this.estadoPolizaService.getAllEstadoPolizas().subscribe((response) => {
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
    this.cargarEstadoPoliza();
  }

  saveEdit() {
    this.editComponent.save();
  }

  isVisibleEdit(estadoPoliza: unknown) {
    const m = estadoPoliza as EstadoPoliza;
    this.estadoPolizaParaEditar = m;
    this.visibleEdit = !this.visibleEdit;
  }

  onEdit(): void {
    this.visibleEdit = false;
    this.cargarEstadoPoliza();
  }

  onDelete(estadoPoliza: unknown): void {
    const m = estadoPoliza as EstadoPoliza;
    this.estadoPolizaService.deleteEstadoPoliza(m.id).subscribe((response) => {
      this.messageService.add({
        severity: response.code === 200 ? 'success' : 'error',
        summary: response.code === 200 ? 'Eliminado' : 'Error',
        detail: response.message,
      });
      if (response.code === 200) {
        this.cargarEstadoPoliza();
      }
    });
  }
}
