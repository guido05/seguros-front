import { Component, inject, signal, ViewChild } from '@angular/core';
import { ModeloService } from '../../../../core/service/modelo/modelo';
import { Create } from '../create/create';
import { Edit } from '../edit/edit';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { DialogModule } from 'primeng/dialog';
import { DividerModule } from 'primeng/divider';
import { ToastModule } from 'primeng/toast';
import { GenericTable } from '../../../../shared/components/generic-table/generic-table';
import { Modelo } from '../../../../models/modelo/modelo';

@Component({
  selector: 'app-view',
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
  templateUrl: './view.html',
  styleUrl: './view.scss',
})
export class Modelos {
  @ViewChild(Create) createComponent!: Create;
  @ViewChild(Edit) editComponent!: Edit;

  private readonly modeloService = inject(ModeloService);
  private readonly messageService = inject(MessageService);
  public columns = [
    { field: 'id', header: 'Id' },
    { field: 'nombre', header: 'Nombre del modelo' },
    { field: 'marca.nombre', header: 'Marca' },
  ];
  public data = signal<Modelo[]>([]);
  public visible = false;
  public visibleEdit = false;
  public modeloParaEditar!: Modelo;

  ngOnInit(): void {
    this.cargarModelos();
  }

  private cargarModelos(): void {
    this.modeloService.getModelos().subscribe((response) => {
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
    this.cargarModelos();
  }

  saveEdit() {
    this.editComponent.save();
  }

  isVisibleEdit(modelo: unknown) {
    const m = modelo as Modelo;
    this.modeloParaEditar = m;
    this.visibleEdit = !this.visibleEdit;
  }

  onEdit(): void {
    this.visibleEdit = false;
    this.cargarModelos();
  }

  onDelete(modelo: unknown): void {
    const m = modelo as Modelo;
    // Confirmación antes de eliminar (recomendado usar p-confirmDialog de PrimeNG)
    this.modeloService.deleteModelo(m.id).subscribe((response) => {
      this.messageService.add({
        severity: response.code === 200 ? 'success' : 'error',
        summary: response.code === 200 ? 'Eliminado' : 'Error',
        detail: response.message,
      });
      if (response.code === 200) {
        this.cargarModelos();
      }
    });
  }
}
