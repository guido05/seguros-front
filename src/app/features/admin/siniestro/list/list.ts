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
import { SiniestroService } from '../../../../core/service/siniestro/siniestro';
import { Siniestro } from '../../../../models/siniestro/siniestro';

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
export class Siniestros {
  @ViewChild(Create) createComponent!: Create;
  @ViewChild(Edit) editComponent!: Edit;

  private readonly siniestroService = inject(SiniestroService);
  private readonly messageService = inject(MessageService);

  public columns = [
    { field: 'id', header: 'Id' },
    { field: 'nroExpediente', header: 'Nro. Expediente' },
    { field: 'polizaId', header: 'Póliza' },
    { field: 'tipoSiniestroId', header: 'Tipo de Siniestro' },
    { field: 'estadoSiniestroId', header: 'Estado' },
    { field: 'fechaDenuncia', header: 'Fecha de Denuncia' },
    { field: 'montoLiquidado', header: 'Monto Liquidado' },
  ];

  public data = signal<Siniestro[]>([]);
  public visible = false;
  public visibleEdit = false;
  public siniestroParaEditar!: Siniestro;

  ngOnInit(): void {
    this.cargarSiniestros();
  }

  private cargarSiniestros(): void {
    this.siniestroService.getSiniestros().subscribe((response) => {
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
    this.cargarSiniestros();
  }

  saveEdit() {
    this.editComponent.save();
  }

  isVisibleEdit(siniestro: unknown) {
    const s = siniestro as Siniestro;
    this.siniestroParaEditar = s;
    this.visibleEdit = !this.visibleEdit;
  }

  onEdit(): void {
    this.visibleEdit = false;
    this.cargarSiniestros();
  }

  onDelete(siniestro: unknown): void {
    const s = siniestro as Siniestro;
    this.siniestroService.deleteSiniestro(s.id).subscribe((response) => {
      this.messageService.add({
        severity: response.code === 200 ? 'success' : 'error',
        summary: response.code === 200 ? 'Eliminado' : 'Error',
        detail: response.message,
      });
      if (response.code === 200) {
        this.cargarSiniestros();
      }
    });
  }
}
