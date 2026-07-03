import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnshriUsersComponent } from './anshri-users.component';

describe('AnshriUsersComponent', () => {
  let component: AnshriUsersComponent;
  let fixture: ComponentFixture<AnshriUsersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnshriUsersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AnshriUsersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
