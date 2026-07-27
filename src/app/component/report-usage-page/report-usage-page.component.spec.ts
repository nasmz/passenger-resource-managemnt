import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportUsagePageComponent } from './report-usage-page.component';

describe('ReportUsagePageComponent', () => {
  let component: ReportUsagePageComponent;
  let fixture: ComponentFixture<ReportUsagePageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportUsagePageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ReportUsagePageComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
