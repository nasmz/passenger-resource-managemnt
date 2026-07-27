import { Component, OnInit } from '@angular/core';
import { PassengerService } from '../../../services/passenger.service';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MembershipService } from '../../../services/membership.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-passenger-form',
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './passenger-form.component.html',
  styleUrl: './passenger-form.component.css',
})
export class PassengerFormComponent implements OnInit{

  constructor(
    private readonly fb:FormBuilder,
    private readonly router: Router,
    public passengerSvc: PassengerService,
    public membershipSvc: MembershipService,
    private readonly route: ActivatedRoute
  ){}

  memberships:any[] = [];
  passengerForm!: FormGroup;
  id!: string;
  isEdit = false;


  ngOnInit(){

    this.passengerForm = this.fb.group({
      name:['', Validators.required],
      membershipId:['',Validators.required]
    })
    this.getMembership();

    this.id = this.route.snapshot.paramMap.get('id')!;
    
    if(this.id){
      this.isEdit = true;
      this.loadPassenger();
    }
  }

  getMembership(){
    this.membershipSvc.getMembershipList().subscribe(res => {
      this.memberships = res;
    });
  }


  loadPassenger(){
     this.passengerSvc.getPassengerById(this.id)
      .subscribe(res=>{
        this.passengerForm.patchValue({
          name: res.name,
          membershipId: res.membershipId
        });
      });
  }

  savePassenger(){
    if(this.passengerForm.invalid){
      return;
    }

    const data = this.passengerForm?.value;

    if (this.isEdit) {
      this.passengerSvc.updatePassenger(this.id, data)
      .subscribe(()=>{
       this.backPassengerList();
      });
      
    } else {
        this.passengerSvc.createPassenger(this.passengerForm.value).subscribe(()=>{
          this.backPassengerList();
        });
    }
}


  backPassengerList(){
    this.router.navigate(['/passenger']);
  }

}
