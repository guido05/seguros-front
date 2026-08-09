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
import { ClienteService } from '../../../../core/service/cliente/cliente';
import { Cliente } from '../../../../models/clientes/cliente';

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
export class Clientes {
  @ViewChild(Create) createComponent!: Create;
  @ViewChild(Edit) editComponent!: Edit;

  private readonly clienteService = inject(ClienteService);
  private readonly messageService = inject(MessageService);
  public columns = [
    { field: 'id', header: 'Id' },
    { field: 'nombre' },
    { field: 'apellido' },
    { field: 'documento' },
    { field: 'telefono' },
    { field: 'email' },
    { field: 'domicilio' },
    { field: 'fechaNacimiento' },
  ];
  public data = signal<Cliente[]>([]);
  public visible = false;
  public visibleEdit = false;
  public clienteParaEditar!: Cliente;

  ngOnInit(): void {
    this.cargarClientes();
  }

  private cargarClientes(): void {
    this.clienteService.getAllClientes().subscribe((response) => {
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
    this.cargarClientes();
  }

  saveEdit() {
    this.editComponent.save();
  }

  isVisibleEdit(cliente: unknown) {
    const m = cliente as Cliente;
    this.clienteParaEditar = m;
    this.visibleEdit = !this.visibleEdit;
  }

  onEdit(): void {
    this.visibleEdit = false;
    this.cargarClientes();
  }

  onDelete(cliente: unknown): void {
    const m = cliente as Cliente;
    // Confirmación antes de eliminar (recomendado usar p-confirmDialog de PrimeNG)
    this.clienteService.deleteCliente(m.id).subscribe((response) => {
      this.messageService.add({
        severity: response.code === 200 ? 'success' : 'error',
        summary: response.code === 200 ? 'Eliminado' : 'Error',
        detail: response.message,
      });
      if (response.code === 200) {
        this.cargarClientes();
      }
    });
  }
}
