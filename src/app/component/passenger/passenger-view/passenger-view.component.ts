import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PassengerService } from '../../../services/passenger.service';
import * as bootstrap from 'bootstrap';
import { ResourceUsageService } from '../../../services/resource-usage.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-passenger-view',
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './passenger-view.component.html',
  styleUrl: './passenger-view.component.css',
})
export class PassengerViewComponent implements OnInit {

  passenger:any;
  resourceList:any[]=[];
  selectedResource:any;
  usageCount:number = 0;

  constructor(
    private route:ActivatedRoute,
    private passengerService:PassengerService,
    private resourceUsageSvc: ResourceUsageService
  ){}


  ngOnInit(){
    this.route.paramMap.subscribe(params => {
        const id = params.get('id');
        if(id){
            this.loadPassenger(id);
        }
    });
  }

  loadPassenger(id:string){
    this.passengerService
    .getPassengerById(id)
    .subscribe(res=>{
        console.log(res);
        this.passenger=res;
        this.resourceList =
        res.membership.membershipResources
        .map((x:any)=>x.resource);
    });
  }

  useResource(resource:any){
    this.selectedResource = resource;
    this.usageCount = 0;

    const modal =
    new bootstrap.Modal(
        document.getElementById('usageModal')!
    );

    modal.show();
  }

  submitUsage(){


const data = {

    passengerId:this.passenger.id,

    resourceId:this.selectedResource.id,

    usageCount:this.usageCount,

    usageDate:new Date()

};



this.resourceUsageSvc
.createResourceUse(data)
.subscribe({

next:(res)=>{


console.log("Saved",res);


alert("Usage recorded");


},


error:(err)=>{

console.log(err);

}

});


}
}
