import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashbaordHeaderComponent } from './dashbaord-header.component';

describe('DashbaordHeaderComponent', () => {
  let component: DashbaordHeaderComponent;
  let fixture: ComponentFixture<DashbaordHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashbaordHeaderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashbaordHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
