import { Component } from '@angular/core';
import { LoadSpinnerService } from '../../../services/load-spinner.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading-spinner',
  imports: [CommonModule],
  templateUrl: './loading-spinner.component.html',
  styleUrl: './loading-spinner.component.css',
})
export class LoadingSpinnerComponent {

  loadingData$;

  constructor(public loadSvc: LoadSpinnerService){
    this.loadingData$ = this.loadSvc.loading$;
  }
}
