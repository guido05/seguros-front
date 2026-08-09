import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { MenuItem } from '../../models/menu-item';
import { MENU_ITEMS } from '../../core/config/menu.config';

@Component({
  selector: 'app-horizontal-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, ButtonModule, RouterModule],
  templateUrl: './horizontal-layout.html',
  styleUrl: './horizontal-layout.scss',
})
export class HorizontalLayout {
  readonly mobileMenuOpen = signal(false);
  readonly openDropdown = signal<string | null>(null);

  readonly menuItems: MenuItem[] = MENU_ITEMS;

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((value) => !value);
    this.openDropdown.set(null);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
    this.openDropdown.set(null);
  }

  toggleDropdown(label: string): void {
    this.openDropdown.update((current) => (current === label ? null : label));
  }

  isDropdownOpen(label: string): boolean {
    return this.openDropdown() === label;
  }

  // Cierra el dropdown abierto si se hace click fuera del menú (solo desktop).
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.menu-group')) {
      this.openDropdown.set(null);
    }
  }
}
