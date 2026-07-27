import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SidebarPageComponent } from './sidebar-page.component';

describe('SidebarPageComponent', () => {
  let component: SidebarPageComponent;
  let fixture: ComponentFixture<SidebarPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarPageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SidebarPageComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
