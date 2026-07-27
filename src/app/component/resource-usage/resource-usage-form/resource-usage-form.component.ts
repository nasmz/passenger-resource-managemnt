import { Component, OnInit } from '@angular/core';
import { ResourceUsageService } from '../../../services/resource-usage.service';
import { LoadSpinnerService } from '../../../services/load-spinner.service';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PassengerService } from '../../../services/passenger.service';
import { ResourceService } from '../../../services/resource.service';
import { MembershipService } from '../../../services/membership.service';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-resource-usage-form',
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './resource-usage-form.component.html',
  styleUrl: './resource-usage-form.component.css',
})
export class ResourceUsageFormComponent implements OnInit {

  resourceId!: number | null;
  isEditMode: boolean = false;
  usageForm!: FormGroup;
  usageCount:number = 1;
  passengerList:any[] = [];
  resourceList:any[] = [];
  resources:any[] = [];
  resourceUsage = {
    passengerId:'',
    usageDate:''
  }
  passenger:any[] = [];
      successMessage ='';
    errorMessage = '';

 


  constructor(  
    public usageResourceSvc: ResourceUsageService,
    public loadSvc:LoadSpinnerService,
    public passengerSvc: PassengerService,
    public resourceSvc: ResourceService,
    public membershipResSvc: MembershipService,
    private readonly fb: FormBuilder,
    private readonly router: Router
  ){}

  
  ngOnInit(): void {
    this.loadPassenger();
   // this.loadResource();
    this.createUsageForm();
    this.addResource();
    
  }


  loadPassenger(){
    console.log('load passenger')
      this.passengerSvc.getPassengerList()
    .subscribe({
      next: (res) => {
        this.passengerList = res;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  // loadResource(){
  //   this.resourceSvc.getResourceList()
  //   .subscribe({
  //     next: (res) => {
  //       this.resourceList = res;
  //     },
  //     error: (err) => {
  //       console.error(err);
  //     }
  //   });
  // }

  createUsageForm(){
    this.usageForm = this.fb.group({
      passengerId: ['', Validators.required],
      usageDate:['', Validators.required],
      resourcesData: this.fb.array([])
    });
  }

  loadUsageData(id: number) {
    // this.usageResourceSvc.getResourceUseById(id)
    // .subscribe({
    //   next: (a) => {
    //     this.usageForm.patchValue({
    //       passanger: a.customer_id,
    //       invoiceDate: a.invoice_date,
    //       statusId: a.status_id,
    //       invoiceNo: a.no
    //     });

    //     //details invoice
    //     this.itemDetails.clear();

    //     a.inv_details.forEach((i:any) => {
    //       this.addResource(i);
    //     });

    //   },
    //   error: (err) => {
    //     console.error(err);
    //   }
    // });
  }

  loadUsageList(){
    this.router.navigate(['/resource-usage'])
    .then(() => {
      window.location.reload();
    });
  }

  /* Function for Row Table Resources */

  get resourcesData() : FormArray{
    return this.usageForm.get('resourcesData') as FormArray;
  }

  createResourceDataRow(){
    return this.fb.group({
        id:[null],
        resourceId:['', Validators.required],
        usageCount:[1, Validators.required]
    });
  }

  addResource(){
    this.resourcesData.push(
      this.createResourceDataRow()
    );
  }

  removeResource(a:any){
    this.resourcesData.removeAt(a);
  }

  //display resource based on passenger level/membership
  onPassengerChange(passengerId: string) {
    this.passengerSvc.getPassengerById(passengerId)
    .subscribe(res => {

      this.passenger = res;

      this.resourceList = res.membership.membershipResources.map(
        (x: any) => x.resource)
        .filter((resource:any)=> resource.status === 'Available'
      );

      console.log(this.resourceList)

    });
  }

  submit()
  {
    if(this.usageForm.invalid){
        return;
    }
    const formValue = this.usageForm.value;
    const requests = formValue.resourcesData.map((item:any) => {

    const data = {
        passengerId: formValue.passengerId,
        resourceId: item.resourceId,
        usageCount: item.usageCount,
        usageDate: formValue.usageDate
    };

      return this.usageResourceSvc.createResourceUse(data);

    });

    forkJoin(requests).subscribe({
        next:(res)=>{
            this.successMessage = "Resource usage saved successfully"
            this.usageForm.reset();
            this.loadUsageList();
        },
        error:(err)=>{
            console.log(err);
            this.errorMessage = "Failed to save resource usage";
        }
    });
}

  showSuccess(message: string) {
    this.successMessage = message;
  }

  showError(message: string) {
    this.errorMessage = message;
  }
}
