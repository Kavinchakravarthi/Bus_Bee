import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';


@Injectable({
  providedIn: 'root'
})
export class ScheduleService {
  private apiUrl = `http://localhost:3000/api/schedules`;

  constructor(private http: HttpClient) {}

  getSchedules(source?: string, destination?: string, date?: string) {
    let params: any = {};
    if (source) params.source = source;
    if (destination) params.destination = destination;
    if (date) params.date = date;
    
    return this.http.get(this.apiUrl, { params });
  }

  getSchedule(id: string) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
}