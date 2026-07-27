import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResourceUsageFormComponent } from './resource-usage-form.component';

describe('ResourceUsageFormComponent', () => {
  let component: ResourceUsageFormComponent;
  let fixture: ComponentFixture<ResourceUsageFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResourceUsageFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ResourceUsageFormComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
