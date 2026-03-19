import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KuberaComponent } from './kubera.component';

describe('KuberaComponent', () => {
  let component: KuberaComponent;
  let fixture: ComponentFixture<KuberaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KuberaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(KuberaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
