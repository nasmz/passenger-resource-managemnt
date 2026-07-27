import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PassengerService {

private readonly baseUrl = environment.apiUrl + '/passenger';

  constructor(private readonly http: HttpClient) { }

  // list CRUD API 

  getPassengerList() {
    console.log('sini');
    return this.http.get<any[]>(`${this.baseUrl}`);
  }
  
  getPassengerById(id: string) {
    return this.http.get<any>(`${this.baseUrl}/${id}`);
  }

  createPassenger(data: any) {
    return this.http.post(`${this.baseUrl}`, data);
  }

  updatePassenger(id:string, data: any) {
    return this.http.put(`${this.baseUrl}/${id}`,data);
  }

  removePassenger(id: string) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
