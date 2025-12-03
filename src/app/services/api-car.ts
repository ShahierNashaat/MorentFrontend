import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Icar } from '../models/icar';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ApiCar {
  constructor(private httpClient: HttpClient ) {}

  getAllCars(page:number = 1): Observable<Icar[]> {
    return this.httpClient.get<Icar[]>(`${environment.baseUrl}/api/Car?Page=${page}`);
  }

  getMaxRentPrice(): Observable<number> {
    return this.httpClient.get<number>(`${environment.baseUrl}/api/Car/GetMaxRentPrice`);
  }

  getFilteredCars(searchValue:string = "", types:string[] = [], capacities:number[] = [], maxPrice:number = 0 ): Observable<Icar[]> {
    let postBody = {
      "name": searchValue,
      "types": types,
      "capacities": capacities,
      "maxPrice": maxPrice
    }
    return this.httpClient.post<Icar[]>(`${environment.baseUrl}/api/Car`, postBody);
  }

  getCarById(id:number): Observable<Icar> {
    return this.httpClient.get<Icar>(`${environment.baseUrl}/api/Car/${id}`);
  }
}
