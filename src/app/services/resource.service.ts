import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ResourceService {
  
  private readonly baseUrl = `${environment.apiUrl}/resource`;

  constructor(private readonly http: HttpClient) { }

  // list CRUD API for resource

  getResourceList() {
    console.log('sini');
    return this.http.get<any[]>(`${this.baseUrl}`);
  }
  
  getResourceById(id: string) {
    return this.http.get<any>(`${this.baseUrl}/${id}`);
  }

  createResource(data: any) {
    return this.http.post(`${this.baseUrl}`, data);
  }

  updateResource(id:string, data: any) {
    return this.http.put(`${this.baseUrl}/${id}`,data);
  }

  removeResource(id: string) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
