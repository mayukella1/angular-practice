import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashbaordSidenavComponent } from './dashbaord-sidenav.component';

describe('DashbaordSidenavComponent', () => {
  let component: DashbaordSidenavComponent;
  let fixture: ComponentFixture<DashbaordSidenavComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashbaordSidenavComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashbaordSidenavComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
