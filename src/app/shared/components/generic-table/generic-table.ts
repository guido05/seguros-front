import { Component, EventEmitter, Output, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';

export interface TableColumn {
  field: string;
  header?: string; // si no se especifica, se autogenera desde field
}

@Component({
  selector: 'app-generic-table',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    IconFieldModule,
    InputIconModule,
  ],
  templateUrl: './generic-table.html',
  styleUrl: './generic-table.scss',
})
export class GenericTable {
  data = input<unknown[]>([]);
  columns = input<TableColumn[]>([]);

  @Output() edit = new EventEmitter<unknown>();
  @Output() delete = new EventEmitter<unknown>();

  onEdit(item: unknown): void {
    this.edit.emit(item);
  }

  onDelete(item: unknown): void {
    this.delete.emit(item);
  }

  formatHeader(col: TableColumn): string {
    if (col.header) return col.header;

    const field = col.field;
    if (!field) return '';
    const parts = field.split('.');
    const lastPart = parts[parts.length - 1];

    return lastPart
      .replace(/([A-Z])/g, ' $1')
      .replace(/[_-]/g, ' ')
      .trim()
      .replace(/^\w/, (c) => c.toUpperCase());
  }

  isBoolean(value: unknown): boolean {
    return typeof value === 'boolean';
  }

  isDate(value: unknown): boolean {
    if (value instanceof Date) return true;
    if (typeof value === 'string') {
      const isoDateRegRef = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/;
      return isoDateRegRef.test(value);
    }
    return false;
  }

  getNestedValue(obj: unknown, path: string): unknown {
    if (!obj || !path) return '';
    return path
      .split('.')
      .reduce((acc: unknown, part: string) => acc && acc[part as keyof typeof acc], obj);
  }

  // en generic-table.ts, agregar:
  getFields(): string[] {
    return this.columns().map((c) => c.field);
  }
}
