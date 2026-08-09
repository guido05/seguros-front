import { Component, inject, OnInit, signal, ViewChild } from '@angular/core';
import { Marca } from '../../../../models/marca/marca';
import { MarcaService } from '../../../../core/service/marca/marca';
import { GenericTable } from '../../../../shared/components/generic-table/generic-table';
import { MessageService } from 'primeng/api';
import { CardModule } from 'primeng/card';
import { ToastModule } from 'primeng/toast';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { DialogModule } from 'primeng/dialog';
import { Create } from '../create/create';
import { Edit } from '../edit/edit';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-marcas',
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
  templateUrl: './marcas.html',
  styleUrl: './marcas.scss',
})
export class Marcas implements OnInit {
  @ViewChild(Create) createComponent!: Create;
  @ViewChild(Edit) editComponent!: Edit;

  private readonly marcaService = inject(MarcaService);
  private readonly messageService = inject(MessageService);
  public columns = [{ field: 'id', header: 'Id' }, { field: 'nombre' }];
  public data = signal<Marca[]>([]);
  public visible = false;
  public visibleEdit = false;
  public marcaParaEditar!: Marca;

  ngOnInit(): void {
    this.cargarMarcas();
  }

  private cargarMarcas(): void {
    this.marcaService.getMarcas().subscribe((response) => {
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
    this.cargarMarcas();
  }

  saveEdit() {
    this.editComponent.save();
  }

  isVisibleEdit(marca: unknown) {
    const m = marca as Marca;
    this.marcaParaEditar = m;
    this.visibleEdit = !this.visibleEdit;
  }

  onEdit(): void {
    this.visibleEdit = false;
    this.cargarMarcas();
  }

  onDelete(marca: unknown): void {
    const m = marca as Marca;
    // Confirmación antes de eliminar (recomendado usar p-confirmDialog de PrimeNG)
    this.marcaService.deleteMarca(m.id).subscribe((response) => {
      this.messageService.add({
        severity: response.code === 200 ? 'success' : 'error',
        summary: response.code === 200 ? 'Eliminado' : 'Error',
        detail: response.message,
      });
      if (response.code === 200) {
        this.cargarMarcas();
      }
    });
  }
}
