import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLinkWithHref } from '@angular/router';
import { ApiCar } from '../../services/api-car';
import { Icar } from '../../models/icar';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-details',
  imports: [CurrencyPipe, RouterLinkWithHref],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {
  car:Icar = {} as Icar;
  carId:number = 0;

  constructor(private _activatedRoute: ActivatedRoute, private _ApiCarService: ApiCar, private router: Router) {}

  ngOnInit(): void {
    this._activatedRoute.paramMap.subscribe(params => {
      this.carId = Number(params.get('id')) || 0;
      this._ApiCarService.getCarById(this.carId).subscribe({
        next: (carFrmDb) => {
          this.car = carFrmDb;
        },
        error: (err) => {
          this.router.navigate(['/NotFound']);
        }
      });
    });
  }

}
