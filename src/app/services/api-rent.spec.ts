import { TestBed } from '@angular/core/testing';

import { ApiRent } from './api-rent';

describe('ApiRent', () => {
  let service: ApiRent;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApiRent);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
