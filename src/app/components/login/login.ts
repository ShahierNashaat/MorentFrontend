import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLinkWithHref } from '@angular/router';
import { UserAuth } from '../../services/user-auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule, RouterLinkWithHref],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  name: string = "";
  password: string = "";
  invalidResponse: boolean = false;

  constructor(private _UserAuth:UserAuth, private router: Router) {}

  loginRequest(){
    this._UserAuth.login(this.name, this.password).subscribe({
      next: (response) => {
        localStorage.setItem("morentName", this.name);
        localStorage.setItem("morentToken", response.token);
        this.invalidResponse = false;
        this.router.navigate(['/Home']);
      },
      error: (er) => {
        console.log(er);
        this.invalidResponse = true;
      }
    });
  }
}
