import { TestBed } from '@angular/core/testing';

import { ApiCar } from './api-car';

describe('ApiCar', () => {
  let service: ApiCar;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApiCar);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
