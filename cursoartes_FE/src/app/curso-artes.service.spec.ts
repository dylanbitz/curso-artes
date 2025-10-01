import { TestBed } from '@angular/core/testing';

import { CursoArtesService } from './curso-artes.service';

describe('CursoArtesService', () => {
  let service: CursoArtesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CursoArtesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
