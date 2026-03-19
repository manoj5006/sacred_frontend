import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SriRamComponent } from './sri-ram.component';

describe('SriRamComponent', () => {
  let component: SriRamComponent;
  let fixture: ComponentFixture<SriRamComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SriRamComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SriRamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
