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
import { TipoSiniestroService } from '../../../../core/service/tiposSiniestro/tipo-siniestro';
import { TipoSiniestro } from '../../../../models/tipoSiniestro/tipo-siniestro';
import { AseguradoraService } from '../../../../core/service/aseguradora/aseguradora';
import { Aseguradora } from '../../../../models/aseguradora/aseguradora';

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
export class Aseguradoras {
  @ViewChild(Create) createComponent!: Create;
  @ViewChild(Edit) editComponent!: Edit;

  private readonly aseguradoraService = inject(AseguradoraService);
  private readonly messageService = inject(MessageService);
  public columns = [
    { field: 'id', header: 'Id' },
    { field: 'nombre' },
    { field: 'contactoComercial' },
    { field: 'telefono' },
    { field: 'email' },
  ];
  public data = signal<Aseguradora[]>([]);
  public visible = false;
  public visibleEdit = false;
  public aseguradoraParaEditar!: Aseguradora;

  ngOnInit(): void {
    this.cargarAseguradoras();
  }

  private cargarAseguradoras(): void {
    this.aseguradoraService.getAllAseguradoras().subscribe((response) => {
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
    this.cargarAseguradoras();
  }

  saveEdit() {
    this.editComponent.save();
  }

  isVisibleEdit(aseguradora: unknown) {
    const m = aseguradora as Aseguradora;
    this.aseguradoraParaEditar = m;
    this.visibleEdit = !this.visibleEdit;
  }

  onEdit(): void {
    this.visibleEdit = false;
    this.cargarAseguradoras();
  }

  onDelete(aseguradora: unknown): void {
    const m = aseguradora as Aseguradora;
    // Confirmación antes de eliminar (recomendado usar p-confirmDialog de PrimeNG)
    this.aseguradoraService.deleteAseguradora(m.id).subscribe((response) => {
      this.messageService.add({
        severity: response.code === 200 ? 'success' : 'error',
        summary: response.code === 200 ? 'Eliminado' : 'Error',
        detail: response.message,
      });
      if (response.code === 200) {
        this.cargarAseguradoras();
      }
    });
  }
}
