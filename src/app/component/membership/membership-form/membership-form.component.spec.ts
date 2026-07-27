import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MembershipFormComponent } from './membership-form.component';

describe('MembershipFormComponent', () => {
  let component: MembershipFormComponent;
  let fixture: ComponentFixture<MembershipFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MembershipFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MembershipFormComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
