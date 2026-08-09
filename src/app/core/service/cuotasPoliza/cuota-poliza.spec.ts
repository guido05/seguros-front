import { TestBed } from '@angular/core/testing';

import { CuotaPoliza } from './cuota-poliza';

describe('CuotaPoliza', () => {
  let service: CuotaPoliza;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CuotaPoliza);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
