import { Component } from '@angular/core';
import { User } from '../model/user.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-login',
    imports: [CommonModule, FormsModule, RouterLink],
    templateUrl: './login.component.html',
    styles: ``
})
export class LoginComponent {
    user = new User();
    erreur = 0;
    message: string = 'Login ou mot de passe errones.';

    constructor(private authService: AuthService, private router: Router) {}

    onLoggedin() {
        this.authService.login(this.user).subscribe({
            next: (data) => {
                const jwToken = data.headers.get('Authorization');
                if (jwToken) {
                    this.authService.saveToken(jwToken);
                }
                this.router.navigate(['/voitures']);
            },
            error: (err: any) => {
                this.erreur = 1;
                if (err.error?.errorCause === 'disabled')
                    this.message = 'Compte desactive. Veuillez valider votre email.';
                else
                    this.message = 'Login ou mot de passe errones.';
            }
        });
    }
}