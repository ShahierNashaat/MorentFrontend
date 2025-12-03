import { Component } from '@angular/core';
import { UserAuth } from '../../services/user-auth';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLinkWithHref } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule, CommonModule, RouterLinkWithHref],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  userName: string = "";
  email: string = "";
  password: string = "";
  confirmPassword: string = "";
  invalidResponse: boolean = false;
  errors: string = ""

  constructor(private _UserAuth:UserAuth, private router: Router) {}

  registerRequest() {
    this._UserAuth.register(this.userName, this.password, this.email).subscribe({
      next: (response) => {
        this.invalidResponse = false;
        this.router.navigate(['/Login']);
      },
      error: (er) => {
        console.log(er);
        this.errors = er;
        this.invalidResponse = true;
      }
    });
  }
}
