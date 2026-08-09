import { TestBed } from '@angular/core/testing';

import { TipoPoliza } from './tipo-poliza';

describe('TipoPoliza', () => {
  let service: TipoPoliza;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TipoPoliza);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
