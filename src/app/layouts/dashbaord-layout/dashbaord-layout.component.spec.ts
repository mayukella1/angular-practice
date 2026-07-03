import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashbaordLayoutComponent } from './dashbaord-layout.component';

describe('DashbaordLayoutComponent', () => {
  let component: DashbaordLayoutComponent;
  let fixture: ComponentFixture<DashbaordLayoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashbaordLayoutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashbaordLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
