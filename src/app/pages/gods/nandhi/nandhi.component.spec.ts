import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NandhiComponent } from './nandhi.component';

describe('NandhiComponent', () => {
  let component: NandhiComponent;
  let fixture: ComponentFixture<NandhiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NandhiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NandhiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
