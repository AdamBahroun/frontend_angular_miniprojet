import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';
@Component({
  selector: 'app-root',
  standalone:true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit{
  title = 'voiture';
   constructor (public authService: AuthService,private router: Router,) {}
   ngOnInit() {
  let isLoggedIn:  string;
  let loggedUser: string;
  isLoggedIn = localStorage.getItem('isloggedIn') ?? '';
  loggedUser = localStorage.getItem('loggedUser') ?? '';
  if (isLoggedIn !== "true" || !loggedUser) {
    this.router.navigate(['/login']);
  } else {
    this.authService.setLoggedUserFromLocalStorage(loggedUser);
  }
}

    onLogout(){
    console.log("logout-------1");
    this.authService.logout();
  }
}
