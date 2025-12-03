import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Irent } from '../models/irent';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { UserAuth } from './user-auth';

@Injectable({
  providedIn: 'root',
})
export class ApiRent {
  constructor(private httpClient: HttpClient, private UserAuth:UserAuth) {}

  addRent(rent: Irent): Observable<Irent> {
    let requestBody = {
      "pickUpLocation": rent.pickUpLocation,
      "pickUpDate": rent.pickUpDate,
      "pickUpTime": rent.pickUpTime,
      "dropOffLocation": rent.dropOffLocation,
      "dropOffDate": rent.dropOffDate,
      "dropOffTime": rent.dropOffTime,
      "totalRentPrice": rent.totalRentPrice,
      "carId": rent.carId
    }
    return this.httpClient.post<Irent>(`${environment.baseUrl}/api/Rent`, requestBody, {
      headers: new HttpHeaders({
        'Authorization': 'bearer ' + this.UserAuth.getToken() || '',
        'Content-Type': 'application/json'
      })
    });
  }
}
