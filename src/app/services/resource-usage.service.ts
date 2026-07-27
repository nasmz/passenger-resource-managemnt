import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ResourceUsageService {

private readonly baseUrl = `${environment.apiUrl}/resourceusage`;

constructor(private readonly http: HttpClient) { }

  // list CRUD API for resource

  getResourceUsageList() {
    console.log('sini');
    return this.http.get<any[]>(`${this.baseUrl}`);
  }
  
  getResourceUseById(id: string) {
    return this.http.get<any>(`${this.baseUrl}/${id}`);
  }

  createResourceUse(data: any) {
    return this.http.post(`${this.baseUrl}`, data);
  }

  updateResourceUse(id:string, data: any) {
    return this.http.put(`${this.baseUrl}/${id}`,data);
  }

  removeResourceUse(id: string) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }

  getResourceUsageReport(){
    return this.http.get<any[]>(
      `${this.baseUrl}/resource-usage`
    );
  }
}
