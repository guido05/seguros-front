import { TestBed } from '@angular/core/testing';

import { EstadocuotaService } from './estado-cuota';

describe('EstadocuotaService', () => {
  let service: EstadocuotaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EstadocuotaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
