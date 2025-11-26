import { Injectable } from '@angular/core';
import { User } from '../model/user.model';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  users: User[] = [
    { "username": "Admin", "password": "123", "roles": ['ADMIN'] },
    { "username": "ahmed", "password": "123", "roles": ['USER'] }
  ];
  
  public loggedUser!: string;
  public isloggedIn: Boolean = false;
  public roles!: string[];

  constructor(private router: Router) { }
  SignIn(user: User): Boolean {
    let validUser: Boolean = false;
    this.users.forEach((curUser) => {
      // Vérification insensible à la casse pour le username
      if (user.username.toLowerCase() === curUser.username.toLowerCase() && user.password == curUser.password) {
        validUser = true;
        this.loggedUser = curUser.username; // On garde le username original
        this.isloggedIn = true;
        this.roles = curUser.roles;
        localStorage.setItem('loggedUser', this.loggedUser);
        localStorage.setItem('isloggedIn', String(this.isloggedIn));
      }
    });

    return validUser;
  }

  logout() { 
    this.loggedUser = undefined!;
    this.roles = undefined!;
    this.isloggedIn = false;
    localStorage.removeItem('loggedUser');
    localStorage.setItem('isloggedIn', String(this.isloggedIn));
    this.router.navigate(['/login']);
  }

   isAdmin():Boolean{
    if (!this.roles) //this.roles== undefiened
       return false;
    return  (this.roles.indexOf('ADMIN') >-1);

  }

  setLoggedUserFromLocalStorage(login: string) {
    this.loggedUser = login;
    this.isloggedIn = true;
    this.getUserRoles(login);
  } 

  // ⭐ MODIFICATION ICI - Récupération des rôles insensible à la casse
  getUserRoles(username: string) {    
    this.users.forEach((curUser) => {
      if (curUser.username.toLowerCase() === username.toLowerCase()) {
        this.roles = curUser.roles;
      }
    });
  } 
}