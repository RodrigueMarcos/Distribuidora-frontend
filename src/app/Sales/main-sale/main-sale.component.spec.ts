import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainSaleComponent } from './main-sale.component';

describe('MainSaleComponent', () => {
  let component: MainSaleComponent;
  let fixture: ComponentFixture<MainSaleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MainSaleComponent]
    });
    fixture = TestBed.createComponent(MainSaleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
