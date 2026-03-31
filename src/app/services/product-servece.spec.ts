import { TestBed } from '@angular/core/testing';

import { ProductServece } from './product-servece';

describe('ProductServece', () => {
  let service: ProductServece;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductServece);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
