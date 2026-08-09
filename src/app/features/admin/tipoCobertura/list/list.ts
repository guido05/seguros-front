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
import { TipoCoberturaService } from '../../../../core/service/tipoCobertura/tipo-cobertura';
import { TipoCobertura } from '../../../../models/tipoCobertura/tipoCobertura';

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
export class TipoCoberturas {
  @ViewChild(Create) createComponent!: Create;
  @ViewChild(Edit) editComponent!: Edit;

  private readonly tipoCoberturaService = inject(TipoCoberturaService);
  private readonly messageService = inject(MessageService);
  public columns = [{ field: 'id', header: 'Id' }, { field: 'nombre' }, { field: 'descripcion' }];
  public data = signal<TipoCobertura[]>([]);
  public visible = false;
  public visibleEdit = false;
  public tipoCoberturaParaEditar!: TipoCobertura;

  ngOnInit(): void {
    this.cargarTipoCobertura();
  }

  private cargarTipoCobertura(): void {
    this.tipoCoberturaService.getTipoCoberturas().subscribe((response) => {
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
    this.cargarTipoCobertura();
  }

  saveEdit() {
    this.editComponent.save();
  }

  isVisibleEdit(tipoCobertura: unknown) {
    const m = tipoCobertura as TipoCobertura;
    this.tipoCoberturaParaEditar = m;
    this.visibleEdit = !this.visibleEdit;
  }

  onEdit(): void {
    this.visibleEdit = false;
    this.cargarTipoCobertura();
  }

  onDelete(tipoCobertura: unknown): void {
    const m = tipoCobertura as TipoCobertura;
    // Confirmación antes de eliminar (recomendado usar p-confirmDialog de PrimeNG)
    this.tipoCoberturaService.deleteTipoCobertura(m.id).subscribe((response) => {
      this.messageService.add({
        severity: response.code === 200 ? 'success' : 'error',
        summary: response.code === 200 ? 'Eliminado' : 'Error',
        detail: response.message,
      });
      if (response.code === 200) {
        this.cargarTipoCobertura();
      }
    });
  }
}
