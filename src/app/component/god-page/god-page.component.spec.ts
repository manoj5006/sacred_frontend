import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GodPageComponent } from './god-page.component';

describe('GodPageComponent', () => {
  let component: GodPageComponent;
  let fixture: ComponentFixture<GodPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GodPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GodPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
