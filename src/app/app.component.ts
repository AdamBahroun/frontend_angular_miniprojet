import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterOutlet, RouterLink],
    templateUrl: './app.component.html',
    styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
    title = 'voiture';

    constructor(public authService: AuthService, private router: Router) {}

    ngOnInit() {
        this.authService.loadToken();
        const token = this.authService.getToken();
        if (!token || this.authService.isTokenExpired()) {
            this.router.navigate(['/login']);
        }
    }

    onLogout() {
        this.authService.logout();
    }
}