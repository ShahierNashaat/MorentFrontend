import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Irent } from '../../models/irent';
import { ApiRent } from '../../services/api-rent';
import { ApiCar } from '../../services/api-car';
import { ActivatedRoute, Router } from '@angular/router';
import { Icar } from '../../models/icar';

@Component({
  selector: 'app-rent',
  imports: [FormsModule, CommonModule, CurrencyPipe],
  templateUrl: './rent.html',
  styleUrl: './rent.css',
})
export class Rent implements OnInit {
  paymentMethod: string = "";
  rent: Irent = {} as Irent;
  car: Icar = {} as Icar;
  confirmConditions = false;
  responseError: boolean = false;

  constructor(private ApiRent:ApiRent, 
    private _ApiCarService: ApiCar, 
    private _activatedRoute: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this._activatedRoute.paramMap.subscribe(params => {
      this.rent.carId = Number(params.get('id')) || 0;
      this._ApiCarService.getCarById(this.rent.carId).subscribe({
        next: (car) => {
          this.car = car;
          this.rent.totalRentPrice = this.car.rentPrice;
        },
        error: (er) => {
          this.router.navigate(['/NotFound']);
        }
      })
    });
    console.log(typeof this.confirmConditions, this.confirmConditions);
  }

  rentRequest(){
    this.ApiRent.addRent(this.rent).subscribe({
      next: (response) => {
        console.log(response);
        this.router.navigate(['/RentSuccessful']);
      },
      error: (err) => {
        console.log(err);
        this.responseError = true;
      }
    });
  }

  calculateTotalRentPrice(){
    if(this.rent.pickUpDate != undefined && this.rent.dropOffDate != undefined){
      let pickUpDateFormat = new Date(this.rent.pickUpDate);
      let dropOffDateFormat = new Date(this.rent.dropOffDate);
      var diff = Math.abs(pickUpDateFormat.getTime() - dropOffDateFormat.getTime());
      var diffDays = Math.ceil(diff / (1000 * 3600 * 24));
      this.rent.totalRentPrice = diffDays * this.car.rentPrice;
    }
  }
}
