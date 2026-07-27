import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PassengerViewComponent } from './passenger-view.component';

describe('PassengerViewComponent', () => {
  let component: PassengerViewComponent;
  let fixture: ComponentFixture<PassengerViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PassengerViewComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PassengerViewComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
