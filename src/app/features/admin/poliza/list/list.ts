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
import { PolizaService } from '../../../../core/service/poliza/poliza';
import { Poliza } from '../../../../models/poliza/poliza';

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
  providers: [MessageService],
})
export class Polizas {
  @ViewChild(Create) createComponent!: Create;
  @ViewChild(Edit) editComponent!: Edit;

  private readonly polizaService = inject(PolizaService);
  private readonly messageService = inject(MessageService);

  public columns = [
    { field: 'id', header: 'Id' },
    { field: 'nroPoliza', header: 'Nro. Póliza' },
    { field: 'clienteId', header: 'Cliente' },
    { field: 'aseguradoraId', header: 'Aseguradora' },
    { field: 'prima', header: 'Prima' },
    { field: 'sumaAsegurada', header: 'Suma Asegurada' },
    { field: 'vigenciaDesde', header: 'Vigencia Desde' },
    { field: 'vigenciaHasta', header: 'Vigencia Hasta' },
  ];

  public data = signal<Poliza[]>([]);
  public visible = false;
  public visibleEdit = false;
  public polizaParaEditar!: Poliza;

  ngOnInit(): void {
    this.cargarPolizas();
  }

  private cargarPolizas(): void {
    this.polizaService.getPolizas().subscribe((response) => {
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
    this.cargarPolizas();
  }

  saveEdit() {
    this.editComponent.save();
  }

  isVisibleEdit(poliza: unknown) {
    const p = poliza as Poliza;
    this.polizaParaEditar = p;
    this.visibleEdit = !this.visibleEdit;
  }

  onEdit(): void {
    this.visibleEdit = false;
    this.cargarPolizas();
  }

  onDelete(poliza: unknown): void {
    const p = poliza as Poliza;
    this.polizaService.deletePoliza(p.id).subscribe((response) => {
      this.messageService.add({
        severity: response.code === 200 ? 'success' : 'error',
        summary: response.code === 200 ? 'Eliminado' : 'Error',
        detail: response.message,
      });
      if (response.code === 200) {
        this.cargarPolizas();
      }
    });
  }
}
