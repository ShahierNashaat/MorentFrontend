import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavigationEnd, Router, RouterLinkWithHref } from '@angular/router';
import { UserAuth } from '../../services/user-auth';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-header',
  imports: [FormsModule, RouterLinkWithHref],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  searchValue: string = '';
  userName: string = '';
  isUserLoged: boolean = false;
  private routerSubscription: Subscription = {} as Subscription;

  constructor(private _UserAuth:UserAuth, private router: Router) {}

  ngOnInit(): void {
    this.routerSubscription = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.isUserLoged = this._UserAuth.getUserLogged();
      this.userName = localStorage.getItem('morentName') || "";
    });
  }

  logout() {
    this._UserAuth.logout();
    this.isUserLoged = this._UserAuth.getUserLogged();
    this.userName = localStorage.getItem('morentName') || "";
    this.router.navigate(['/Login']);
  }
}
