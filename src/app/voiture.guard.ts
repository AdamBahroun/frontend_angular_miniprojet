import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './services/auth.service';
import { inject } from '@angular/core';

export const voitureGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (!authService.isloggedIn || authService.isTokenExpired()) {
        router.navigate(['/login']);
        return false;
    }

    if (!authService.isAdmin()) {
        router.navigate(['/app-forbidden']);
        return false;
    }

    return true;
};