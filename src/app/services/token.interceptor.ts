import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { throwError } from 'rxjs';
import { AuthService } from './auth.service';

const EXCLUDED: string[] = ['/login', '/register', '/verifyEmail'];

function isExcluded(url: string): boolean {
    return EXCLUDED.some(path => url.includes(path));
}

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (!isExcluded(req.url)) {
        if (authService.isTokenExpired()) {
            authService.logout();
            return throwError(() => new Error('Session expirée, veuillez vous reconnecter'));
        }

        const jwt = authService.getToken();
        if (jwt) {
            const reqWithToken = req.clone({
                setHeaders: { Authorization: 'Bearer ' + jwt }
            });
            return next(reqWithToken);
        }
    }

    return next(req);
};