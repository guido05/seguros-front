import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './landing.html',
  styleUrl: './landing.scss',
})
export class Landing {
  private fb = inject(FormBuilder);

  readonly currentYear = new Date().getFullYear();

  menuOpen = signal(false);
  quoteSent = signal(false);

  categorias = ['Automóviles', 'Hogar', 'A.R.T.', 'Robo', 'Y más'];

  productos = [
    { icon: 'pi-car', nombre: 'Automotores' },
    { icon: 'pi-home', nombre: 'Hogar' },
    { icon: 'pi-shield', nombre: 'A.R.T.' },
    { icon: 'pi-building', nombre: 'Integral de Comercio' },
    { icon: 'pi-users', nombre: 'Integral de Consorcios' },
    { icon: 'pi-heart', nombre: 'Seguros de Vida' },
    { icon: 'pi-briefcase', nombre: 'Responsabilidad Civil' },
    { icon: 'pi-file', nombre: 'Caución' },
  ];

  aspectos = [
    'Atención personalizada y cercana en cada etapa del proceso.',
    'Comparación de coberturas entre distintas aseguradoras para conseguir el mejor costo-beneficio.',
    'Asesoramiento técnico basado en experiencia real del rubro asegurador.',
    'Gestión centralizada de todas tus pólizas en un solo lugar.',
  ];

  valores = [
    'Trato personalizado',
    'Asesoramiento técnico',
    'Administración de riesgos',
    'Análisis de alternativas del mercado asegurador',
    'Atención de siniestros',
  ];

  form = this.fb.group({
    nombre: ['', Validators.required],
    contacto: ['', Validators.required],
    tipoSeguro: ['', Validators.required],
    mensaje: [''],
  });

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  enviarCotizacion(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // TODO: conectar con un servicio real (API/email) que reciba la solicitud de cotización.
    this.quoteSent.set(true);
    this.form.reset();
  }
}
