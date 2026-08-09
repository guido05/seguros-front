import { TestBed } from '@angular/core/testing';

import { Poliza } from './poliza';

describe('Poliza', () => {
  let service: Poliza;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Poliza);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
