import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const accessToken = localStorage.getItem('accessToken');
  if(accessToken){
    const modifiedReq = req.clone({
      setHeaders:{
        Authorization: `Bearer ${accessToken}`,
        'Content-Type':'application/json',
      }
    });
    return next(modifiedReq);
  }
  return next(req);
};
