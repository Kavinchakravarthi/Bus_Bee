import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Bus } from '../models/bus.model'; // Adjust path as needed
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BusService {
  private apiUrl = 'http://localhost:3000/api/buses';

  constructor(private http: HttpClient) {}

  // GET all buses
  getBuses(): Observable<Bus[]> {
    return this.http.get<Bus[]>(this.apiUrl);
  }

  // GET bus by id
  getBusById(id: number): Observable<Bus> {
    return this.http.get<Bus>(`${this.apiUrl}/${id}`);
  }

  // POST create a new bus
  addBus(bus: Bus): Observable<Bus> {
  console.log('Adding bus:', bus); // Debug what's being sent
  return this.http.post<Bus>(this.apiUrl, bus, {
    headers: { 'Content-Type': 'application/json' }
  });
}

  // PUT update existing bus
updateBus(bus: Bus): Observable<Bus> {
  console.log('Updating bus with ID:', bus.id, 'Data:', bus);
  return this.http.put<Bus>(`${this.apiUrl}/${bus.id}`, bus);
}

  // DELETE bus by id
  deleteBus(id: number): Observable<any> {
  console.log('Deleting bus with ID:', id); // Debug
  return this.http.delete(`${this.apiUrl}/${id}`, {
    headers: { 'Content-Type': 'application/json' }
  });
}

  // POST add maintenance record
addMaintenanceRecord(busId: number, record: any): Observable<Bus> {
  // Ensure required fields have values
  const completeRecord = {
    date: record.date,
    type: record.type || 'General Maintenance',
    mileage: record.mileage || 0,
    cost: record.cost || 0,
    technician: record.technician || 'Unknown',
    description: record.description || 'No description provided'
  };

  return this.http.post<Bus>(
    `${this.apiUrl}/${busId}/maintenance`, 
    completeRecord,
    { headers: { 'Content-Type': 'application/json' } }
  );
}

removeMaintenanceRecord(busId: number, index: number): Observable<Bus> {
  // Send index as query parameter instead of body
  return this.http.delete<Bus>(
    `${this.apiUrl}/${busId}/maintenance?index=${index}`
  );
}

}
