import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ResourceService } from '../../../services/resource.service';
import { LoadSpinnerService } from '../../../services/load-spinner.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-resource-page',
  imports: [CommonModule, RouterModule],
  templateUrl: './resource-page.component.html',
  styleUrl: './resource-page.component.css',
})
export class ResourcePageComponent implements OnInit{

  resources:any[] = [];
  
    constructor(
      public resourceSvc: ResourceService,
      public loadSvc:LoadSpinnerService
    ){}
  
    ngOnInit(): void {
      this.loadResource();
    }
  
    loadResource(){
      this.resourceSvc.getResourceList().subscribe({
        next: (res) => {
          this.resources = res;
        },
        error: (err) => {
          console.error(err);
        }
      });
    }
  
    removeResource(id:string){
      if(confirm('Are sure to delete this resource?')){
        this.resourceSvc.removeResource(id).subscribe(()=>{
          this.loadResource();
        })
      }
    }
}
