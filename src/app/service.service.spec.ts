import { TestBed } from '@angular/core/testing';

import { NftserviceService } from './service.service';

describe('NftserviceService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: NftserviceService = TestBed.get(NftserviceService);
    expect(service).toBeTruthy();
  });
});
