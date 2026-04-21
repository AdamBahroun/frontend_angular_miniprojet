import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';
import { User } from '../model/user.model';

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [FormsModule, ReactiveFormsModule, CommonModule, RouterLink],
    templateUrl: './register.component.html',
})
export class RegisterComponent implements OnInit {

    user = new User();
    myForm!: FormGroup;
    err: string = '';
    loading: boolean = false;

    constructor(
        private formBuilder: FormBuilder,
        private authService: AuthService,
        private router: Router
    ) {}

    ngOnInit(): void {
        this.myForm = this.formBuilder.group({
            username:        ['', [Validators.required]],
            email:           ['', [Validators.required, Validators.email]],
            password:        ['', [Validators.required, Validators.minLength(6)]],
            confirmPassword: ['', [Validators.required]]
        });
    }

    onRegister() {
        if (this.myForm.get('password')?.value !== this.myForm.get('confirmPassword')?.value) {
            this.err = 'Les mots de passe ne correspondent pas.';
            return;
        }

        if (this.myForm.valid) {
            this.loading = true;
            this.err = '';

            this.user.username = this.myForm.get('username')?.value;
            this.user.email    = this.myForm.get('email')?.value;
            this.user.password = this.myForm.get('password')?.value;

            this.authService.registerUser(this.user).subscribe({
                next: () => {
                    this.loading = false;
                    this.authService.setRegisteredUser(this.user);
                    this.router.navigate(['/verifEmail']);
                },
                error: (err: any) => {
                    this.loading = false;
                    if (err.status === 400)
                        this.err = err.error.message || 'Erreur lors de l\'inscription.';
                    else
                        this.err = 'Erreur serveur. Reessayez plus tard.';
                }
            });
        } else {
            Object.keys(this.myForm.controls).forEach(k => this.myForm.get(k)?.markAsTouched());
        }
    }
}