import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductDetailsCard } from './product-details-card';

describe('ProductDetailsCard', () => {
  let component: ProductDetailsCard;
  let fixture: ComponentFixture<ProductDetailsCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDetailsCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductDetailsCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
