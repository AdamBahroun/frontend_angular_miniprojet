import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { JwtHelperService } from '@auth0/angular-jwt';
import { User } from '../model/user.model';

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    apiURL: string = 'http://localhost:8080/voiture';

    token!: string;
    public loggedUser!: string;
    public isloggedIn: Boolean = false;
    public roles!: string[];
    public registeredUser: User = new User();

    private helper = new JwtHelperService();

    constructor(private router: Router, private http: HttpClient) {
        this.loadToken();
    }

    login(user: User) {
        return this.http.post<any>(this.apiURL + '/login', user, { observe: 'response' });
    }

    saveToken(jwt: string) {
        const token = jwt.startsWith('Bearer ') ? jwt.substring(7) : jwt;
        localStorage.setItem('jwt', token);
        this.token = token;
        this.isloggedIn = true;
        this.decodeJWT();
    }

    decodeJWT() {
        if (!this.token) return;
        const decoded = this.helper.decodeToken(this.token);
        this.roles = decoded.roles;
        this.loggedUser = decoded.sub;
    }

    loadToken() {
        const stored = localStorage.getItem('jwt');
        if (stored) {
            this.token = stored;
            this.isloggedIn = true;
            this.decodeJWT();
        }
    }

    getToken(): string {
        if (!this.token) {
            const stored = localStorage.getItem('jwt');
            if (stored) {
                this.token = stored;
            }
        }
        return this.token;
    }

    isTokenExpired(): Boolean {
        const t = this.getToken();
        if (!t) return true;
        return this.helper.isTokenExpired(t);
    }

    isAdmin(): Boolean {
        if (!this.roles) return false;
        return this.roles.indexOf('ADMIN') >= 0;
    }

    logout() {
        this.loggedUser = undefined!;
        this.roles = undefined!;
        this.token = undefined!;
        this.isloggedIn = false;
        localStorage.removeItem('jwt');
        this.router.navigate(['/login']);
    }

    registerUser(user: User) {
        return this.http.post<User>(this.apiURL + '/register', user, { observe: 'response' });
    }

    setRegisteredUser(user: User) { this.registeredUser = user; }
    getRegisteredUser(): User { return this.registeredUser; }

    validateEmail(code: string) {
        return this.http.get<User>(this.apiURL + '/verifyEmail/' + code);
    }
}