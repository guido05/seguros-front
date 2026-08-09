import { TestBed } from '@angular/core/testing';

import { Siniestro } from './siniestro';

describe('Siniestro', () => {
  let service: Siniestro;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Siniestro);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
