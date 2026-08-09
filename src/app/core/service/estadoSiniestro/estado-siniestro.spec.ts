import { TestBed } from '@angular/core/testing';

import { EstadoSiniestroService } from './estado-siniestro';

describe('EstadoSiniestroService', () => {
  let service: EstadoSiniestroService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EstadoSiniestroService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
