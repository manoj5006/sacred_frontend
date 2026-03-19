import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuyhistoryComponent } from './buyhistory.component';

describe('BuyhistoryComponent', () => {
  let component: BuyhistoryComponent;
  let fixture: ComponentFixture<BuyhistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuyhistoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuyhistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
