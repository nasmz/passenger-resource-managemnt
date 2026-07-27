import { Component, OnInit } from '@angular/core';
import { ResourceUsageService } from '../../services/resource-usage.service';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-report-usage-page',
  imports: [DatePipe, CommonModule],
  templateUrl: './report-usage-page.component.html',
  styleUrl: './report-usage-page.component.css',
})
export class ReportUsagePageComponent implements OnInit {
  reportList:any[] = [];
  totalUsage = 0;
  totalPassenger = 0;
  mostUsedResource = '';

    resourceSummary:any[] = [];

  constructor(
    private readonly resourceUsageSvc: ResourceUsageService
  ){}

  ngOnInit(): void {
    this.loadReport();
  }

  loadReport(){
    this.resourceUsageSvc
      .getResourceUsageReport()
      .subscribe({
        next:(res)=>{
          console.log(res);
          this.reportList = res;

          // total usage
          this.totalUsage = res.reduce(
            (sum:any,x:any)=> sum + x.usageCount,
            0
          );

          // unique passenger
          this.totalPassenger = 
            new Set(res.map(x=>x.passengerName)).size;

          // group resource
          const group:any = {};

          res.forEach(x=>{
              if(!group[x.resourceName]){
                  group[x.resourceName] = 0;
              }
              group[x.resourceName] += x.usageCount;
          });

          this.resourceSummary = Object.keys(group)
          .map(name=>({
              name:name,
              count:group[name],
              percentage:
                Math.round(
                    (group[name] / this.totalUsage) * 100
                )
          }));

          // most used
          this.mostUsedResource =
          this.resourceSummary
          .sort((a,b)=>b.count-a.count)[0]?.name;
        },
        
        error:(err)=>{
          console.log(err);
        }
      });
  }
}
