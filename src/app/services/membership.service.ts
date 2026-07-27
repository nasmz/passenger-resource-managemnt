import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class MembershipService {

private readonly baseUrl = environment.apiUrl + '/memberships';

constructor(private readonly http: HttpClient) { }

  // list CRUD API for membership

  //resource based on memebership
  getResourcesByMembership() {
    console.log('membership LEVEL');
    return this.http.get<any[]>(`${this.baseUrl}/level`);
  }
  
  getMembershipResourceById(membershipId: string) {
    return this.http.get<any>(`${this.baseUrl}/level/${membershipId}`);
  }


  getMembershipList() {
    console.log('membership');
    return this.http.get<any[]>(`${this.baseUrl}`);
  }
  
  getMembershipById(id: string) {
    return this.http.get<any>(`${this.baseUrl}/${id}`);
  }

  createMembership(data: any) {
    return this.http.post(`${this.baseUrl}`, data);
  }

  updateMembership(id:string, data: any) {
    return this.http.put(`${this.baseUrl}/${id}`,data);
  }

  removeMembership(id: string) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
  
}
