import { MenuItem } from '../../models/menu-item';

export const MENU_ITEMS: MenuItem[] = [
  { label: 'Dashboard', icon: 'pi pi-home', route: '/admin/dashboard' },
  {
    label: 'Clientes',
    icon: 'pi pi-id-card',
    route: '/admin/clientes',
  },
  {
    label: 'Vehículos',
    icon: 'pi pi-id-card',
    route: '/admin/vehiculos',
  },
  {
    label: 'Catalogo poliza',
    icon: 'pi pi-cog',
    children: [
      {
        label: 'Pólizas',
        icon: 'pi pi-id-card',
        route: '/admin/polizas',
      },
      {
        label: 'Cuotas de Pólizas',
        icon: 'pi pi-id-card',
        route: '/admin/cuotasPoliza',
      },
      {
        label: 'Siniestros',
        icon: 'pi pi-id-card',
        route: '/admin/siniestros',
      },
    ],
    route: '',
  },
  {
    label: 'Catalogos Seguros',
    icon: 'pi pi-cog',
    children: [
      {
        label: 'Aseguradoras',
        icon: 'pi pi-id-card',
        route: '/admin/aseguradoras',
      },
      {
        label: 'Marcas',
        icon: 'pi pi-id-card',
        route: '/admin/marcas',
      },
      {
        label: 'Modelos',
        icon: 'pi pi-id-card',
        route: '/admin/modelos',
      },
    ],
    route: '',
  },
  {
    label: 'Catalogo de Tipos',
    icon: 'pi pi-cog',
    children: [
      {
        label: 'Tipos de Seguros',
        icon: 'pi pi-id-card',
        route: '/admin/tipoSeguro',
      },
      {
        label: 'Tipos de Pólizas',
        icon: 'pi pi-id-card',
        route: '/admin/tiposPolizas',
      },
      {
        label: 'Tipos de Vehiculos',
        icon: 'pi pi-id-card',
        route: '/admin/tipoVehiculo',
      },
      {
        label: 'Tipos de Siniestros',
        icon: 'pi pi-id-card',
        route: '/admin/tiposSiniestros',
      },
      {
        label: 'Tipo de Coberturas',
        icon: 'pi pi-id-card',
        route: '/admin/tipoCobertura',
      },
    ],
    route: '',
  },
  {
    label: 'Catalogos de Estados',
    icon: 'pi pi-cog',
    children: [
      {
        label: 'Estados de Siniestros',
        icon: 'pi pi-id-card',
        route: '/admin/estadoSiniestro',
      },
      {
        label: 'Estados de Cuotas',
        icon: 'pi pi-id-card',
        route: '/admin/estadoCuotas',
      },
      {
        label: 'Estados de Polizas',
        icon: 'pi pi-id-card',
        route: '/admin/estadoPoliza',
      },
    ],
    route: '',
  },
  {
    label: 'Importación',
    icon: 'pi pi-upload',
    route: '/admin/importacion',
  },
];
