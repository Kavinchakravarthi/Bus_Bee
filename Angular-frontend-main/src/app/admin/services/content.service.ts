// content.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { WebsiteContent } from '../models/content.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ContentService {
  private apiUrl = 'http://localhost:3000/api/content'; 

  constructor(private http: HttpClient) {}

  getContent(): Observable<WebsiteContent> {
    return this.http.get<WebsiteContent>(this.apiUrl);
  }

  updateHomeContent(home: WebsiteContent['home']): Observable<WebsiteContent> {
    return this.http.put<WebsiteContent>(`${this.apiUrl}/home`, home);
  }

  updateAboutContent(about: WebsiteContent['about']): Observable<WebsiteContent> {
    return this.http.put<WebsiteContent>(`${this.apiUrl}/about`, about);
  }

  updateServicesContent(services: WebsiteContent['services']): Observable<WebsiteContent> {
    return this.http.put<WebsiteContent>(`${this.apiUrl}/services`, services);
  }

  uploadImage(file: File): Observable<{ imageUrl: string }> {
    const formData = new FormData();
    formData.append('image', file, file.name);
    return this.http.post<{ imageUrl: string }>(`${this.apiUrl}/upload`, formData);
  }
}