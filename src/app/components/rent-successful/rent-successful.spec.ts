import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentSuccessful } from './rent-successful';

describe('RentSuccessful', () => {
  let component: RentSuccessful;
  let fixture: ComponentFixture<RentSuccessful>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RentSuccessful]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RentSuccessful);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
