import { TestBed } from '@angular/core/testing';

import { TipoSeguro } from './tipo-seguro';

describe('TipoSeguro', () => {
  let service: TipoSeguro;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TipoSeguro);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
