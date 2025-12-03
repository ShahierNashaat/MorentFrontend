import { Component, OnInit } from '@angular/core';
import { ApiCar } from '../../services/api-car';
import { Icar } from '../../models/icar';
import { CurrencyPipe } from '@angular/common';
import { RouterLinkWithHref } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CurrencyPipe, RouterLinkWithHref],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  displayedCars: Icar[] = [];
  pageNumber: number = 1;

  constructor(private _ApiCarService:ApiCar) {}

  ngOnInit(): void{
    this._ApiCarService.getAllCars(this.pageNumber).subscribe({
      next: (cars) => {
        this.displayedCars = cars;
      },
      error: (err) => {
        console.error('Error:', err);
      }
    });
  }

  showMore() {
    this.pageNumber++;
    this._ApiCarService.getAllCars(this.pageNumber).subscribe({
      next: (cars) => {
        this.displayedCars = [...this.displayedCars, ...cars];
      },
      error: (err) => {
        console.error('Error:', err);
      }
    });
  }
}
