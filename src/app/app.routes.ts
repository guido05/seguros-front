import { Routes } from '@angular/router';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { HorizontalLayout } from './layouts/horizontal-layout/horizontal-layout';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/client/landing/landing').then((m) => m.Landing),
    pathMatch: 'full',
  },
  {
    path: 'admin',
    component: AdminLayout,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
      {
        path: 'marcas',
        loadComponent: () => import('./features/admin/marcas/list/marcas').then((m) => m.Marcas),
      },
      {
        path: 'modelos',
        loadComponent: () => import('./features/admin/modelo/view/view').then((m) => m.Modelos),
      },
      {
        path: 'tipoSeguro',
        loadComponent: () =>
          import('./features/admin/tipoSeguro/list/list').then((m) => m.TipoSeguros),
      },
      {
        path: 'tiposPolizas',
        loadComponent: () =>
          import('./features/admin/tipoPoliza/list/list').then((m) => m.TipoPolizas),
      },
      {
        path: 'tipoVehiculo',
        loadComponent: () =>
          import('./features/admin/tipoVehiculo/list/list').then((m) => m.TipoVehiculos),
      },
      {
        path: 'tiposSiniestros',
        loadComponent: () =>
          import('./features/admin/tipoSiniestro/list/list').then((m) => m.TipoSiniestros),
      },
      {
        path: 'tipoCobertura',
        loadComponent: () =>
          import('./features/admin/tipoCobertura/list/list').then((m) => m.TipoCoberturas),
      },
      {
        path: 'estadoSiniestro',
        loadComponent: () =>
          import('./features/admin/estadoSiniestro/list/list').then((m) => m.EstadoSiniestros),
      },
      {
        path: 'estadoCuotas',
        loadComponent: () =>
          import('./features/admin/estadoDeCuotas/list/list').then((m) => m.EstadoCuotas),
      },
      {
        path: 'estadoPoliza',
        loadComponent: () =>
          import('./features/admin/estadoPoliza/list/list').then((m) => m.EstadoPolizas),
      },
      {
        path: 'aseguradoras',
        loadComponent: () =>
          import('./features/admin/aseguradora/list/list').then((m) => m.Aseguradoras),
      },
      {
        path: 'clientes',
        loadComponent: () => import('./features/admin/cliente/list/list').then((m) => m.Clientes),
      },
      {
        path: 'cuotasPoliza',
        loadComponent: () =>
          import('./features/admin/cuotaPoliza/list/list').then((m) => m.CuotaPoliza),
      },
      {
        path: 'importacion',
        loadComponent: () =>
          import('./features/admin/importacion/importacion/importacion').then(
            (m) => m.Importacion,
          ),
      },
      {
        path: 'polizas',
        loadComponent: () => import('./features/admin/poliza/list/list').then((m) => m.Polizas),
      },
      {
        path: 'siniestros',
        loadComponent: () =>
          import('./features/admin/siniestro/list/list').then((m) => m.Siniestros),
      },
      {
        path: 'vehiculos',
        loadComponent: () => import('./features/admin/vehiculo/list/list').then((m) => m.Vehiculos),
      },
    ],
  },
  {
    path: 'horizontal',
    component: HorizontalLayout,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
