import { TestBed } from '@angular/core/testing';

import { EstadoPolizaService } from './estado-poliza';

describe('EstadoPolizaService', () => {
  let service: EstadoPolizaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EstadoPolizaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
