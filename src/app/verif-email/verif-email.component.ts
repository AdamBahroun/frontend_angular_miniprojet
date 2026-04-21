import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { User } from '../model/user.model';

@Component({
    selector: 'app-verif-email',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './verif-email.component.html',
})
export class VerifEmailComponent implements OnInit {
    code: string = '';
    user: User = new User();
    err: string = '';

    constructor(private authService: AuthService, private router: Router) {}

    ngOnInit(): void {
        this.user = this.authService.getRegisteredUser();
    }

    onValidateEmail() {
        this.authService.validateEmail(this.code).subscribe({
            next: () => {
                this.authService.login(this.user).subscribe({
                    next: (data) => {
                        const jwToken = data.headers.get('Authorization')!;
                        this.authService.saveToken(jwToken);
                        this.router.navigate(['/']);
                    },
                    error: () => { this.router.navigate(['/login']); }
                });
            },
            error: (err: any) => {
                if (err.error?.errorCode === 'INVALID_TOKEN')
                    this.err = 'Code invalide !';
                else if (err.error?.errorCode === 'EXPIRED_TOKEN')
                    this.err = 'Code expire ! Reinscrivez-vous.';
                else
                    this.err = err.error?.message || 'Erreur de validation.';
            }
        });
    }
}