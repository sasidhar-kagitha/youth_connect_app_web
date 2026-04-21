import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  console.log('AuthGuard: Checking authentication for route:', state,route);

  const router = inject(Router);

  const accessToken = localStorage.getItem('accessToken');
  // if (!accessToken) {
  //   console.log('AuthGuard: No access token found, redirecting to login');
  //   return false;
  // }
  if(accessToken){
    if(state.url == '/login' || state.url == '/signup'){
      return router.createUrlTree(['/home']);
    }
    return true;
  }

  if(!accessToken){
    if(state.url === '/login' || state.url === '/signup'){
      return true;
    }
    return router.createUrlTree(['/login']);
  }


  console.log('AuthGuard: Access token found, allowing route activation');
  return true;
};
