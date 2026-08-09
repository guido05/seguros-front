import { TestBed } from '@angular/core/testing';

import { ImportacionService } from './importacion';

describe('ImportacionService', () => {
  let service: ImportacionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ImportacionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
