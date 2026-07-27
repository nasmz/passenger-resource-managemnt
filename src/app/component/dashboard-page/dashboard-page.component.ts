import { Component, OnInit } from '@angular/core';
import { PassengerService } from '../../services/passenger.service';
import { ResourceService } from '../../services/resource.service';
import { MembershipService } from '../../services/membership.service';
import { ResourceUsageService } from '../../services/resource-usage.service';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-dashboard-page',
  imports: [],
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.css',
})
export class DashboardPageComponent implements OnInit{

  constructor(public passengerSvc: PassengerService, public resrcSvc: ResourceService, public mmbrShipSvc: MembershipService, public resrcUsgeSvc: ResourceUsageService){}

  passengers: any[] = [];
  totalPassenger = 0;
  totalResource = 0;
  totalMembership = 0;

  recentPassengers:any[]=[];
  recentUsage:any[]=[];


  ngOnInit(): void {
    this.getPassengers();
  }

  getPassengers(): void {
    forkJoin({
        passengers: this.passengerSvc.getPassengerList(),
        resources: this.resrcSvc.getResourceList(),
        memberships: this.mmbrShipSvc.getMembershipList(),
        usages: this.resrcUsgeSvc.getResourceUsageList()
      }).subscribe(result => {

        this.totalPassenger = result.passengers.length;
        this.totalResource = result.resources.length;
        this.totalMembership = result.memberships.length;

        this.recentPassengers = result.passengers.slice(0,5);
        console.log(this.recentPassengers);
        this.recentUsage = result.usages.slice(0,5);
       console.log (this.recentUsage);
      });
  } 
}
