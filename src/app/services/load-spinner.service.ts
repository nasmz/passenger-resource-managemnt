import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoadSpinnerService {

  private readonly loadingData = new BehaviorSubject<boolean>(false);

  loading$ = this.loadingData.asObservable();

  show() {
    this.loadingData.next(true);
  }

  hide() {
    this.loadingData.next(false);
  }
}
