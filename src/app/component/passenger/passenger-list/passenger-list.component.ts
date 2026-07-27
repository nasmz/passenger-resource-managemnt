import { Component, OnInit } from '@angular/core';
import { PassengerService } from '../../../services/passenger.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LoadSpinnerService } from '../../../services/load-spinner.service';

@Component({
  selector: 'app-passenger-list',
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './passenger-list.component.html',
  styleUrl: './passenger-list.component.css',
})
export class PassengerListComponent implements OnInit{

  passengers:any[] = [];

  constructor(
    public passengerSvc: PassengerService,
    public loadSvc:LoadSpinnerService
  ){}

  ngOnInit(): void {
    this.loadPassenger();
  }

  loadPassenger(){
    this.passengerSvc.getPassengerList().subscribe({
      next: (res) => {
        this.passengers = res;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  removePassenger(id:string){
    if(confirm('Are sure to delete this passenger?')){
      this.passengerSvc.removePassenger(id).subscribe(()=>{
        this.loadPassenger();
      })
    }
  }
}
