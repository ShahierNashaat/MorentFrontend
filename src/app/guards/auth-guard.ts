import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { UserAuth } from '../services/user-auth';

export const authGuard: CanActivateFn = (route, state) => {
  let _UserAuthService = inject(UserAuth);
  let router = inject(Router);

  if(_UserAuthService.getUserLogged()){
    return true;
  } else {
    router.navigate(['Login']);
    return false;
  }
};
