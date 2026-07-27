import { Component, OnInit } from '@angular/core';
import { ResourceUsageService } from '../../../services/resource-usage.service';
import { LoadSpinnerService } from '../../../services/load-spinner.service';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-resource-usage',
  imports: [
    CommonModule,
    DatePipe,
    RouterModule
  ],
  templateUrl: './resource-usage.component.html',
  styleUrl: './resource-usage.component.css',
})
export class ResourceUsageComponent implements OnInit {
  
  usageResource:any[] = [];
      
  constructor(
      public usageResourceSvc: ResourceUsageService,
      public loadSvc:LoadSpinnerService
    ){}
    
  ngOnInit(): void {
    this.loadUsageResource();
  }

  loadUsageResource(){
    this.usageResourceSvc.getResourceUsageList().subscribe({
      next: (res) => {
        this.usageResource = res;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}
