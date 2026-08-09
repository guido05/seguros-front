import { TestBed } from '@angular/core/testing';

import { Aseguradora } from './aseguradora';

describe('Aseguradora', () => {
  let service: Aseguradora;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Aseguradora);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
