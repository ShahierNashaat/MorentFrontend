import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiCar } from '../../services/api-car';
import { Icar } from '../../models/icar';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { RouterLinkWithHref } from '@angular/router';

@Component({
  selector: 'app-category',
  imports: [FormsModule, CurrencyPipe, RouterLinkWithHref],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class Category implements OnInit {
  displayedCars:Icar[] = [];
  searchValue:string = "";
  types:string[] = [];
  capacities:number[] = [];
  maxPrice:number = 0;

  constructor(private _activatedRoute: ActivatedRoute, private _ApiCarService: ApiCar) {}

  ngOnInit(): void {
    this._activatedRoute.paramMap.subscribe(params => {
      this._ApiCarService.getMaxRentPrice().subscribe({
        next: (max) => {
          this.maxPrice = max;
          this.searchValue = params.get('search') || "";
          this.updateDisplayedCars();
        },
        error: (err) => {
          console.log(err);
        }
      });
    });
  }

  updateTypes(type:string, event:Event) {
    const isChecked = (event.target as HTMLInputElement).checked;
    if(isChecked){
      this.types.push(type);
    }
    else {
      this.types = this.types.filter(t => t !== type);
    }    

    this.updateDisplayedCars();
  }

  updateCapacities(capacity:number, event:Event) {
    const isChecked = (event.target as HTMLInputElement).checked;
    if(isChecked){
      this.capacities.push(capacity);
    }
    else {
      this.capacities = this.capacities.filter(c => c !== capacity);
    }

    this.updateDisplayedCars();
  }

  updateMaxPrice(event:Event) {
    this.maxPrice = +(event.target as HTMLInputElement).value;
    this.updateDisplayedCars();
  }

  updateDisplayedCars(){
    this._ApiCarService.getFilteredCars(this.searchValue, this.types, this.capacities, this.maxPrice).subscribe({
      next: (cars) => {
        this.displayedCars = cars;
      }
    });
  }

}
