import { Component } from '@angular/core';
import { User } from '../model/user.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule,FormsModule],
  templateUrl: './login.component.html',
  styles: ``
})
export class LoginComponent {
  user =new User();
  erreur =0;
  constructor(private authService : AuthService, private router: Router) {}
onLoggedin(){
  console.log(this.user);
  let isValideUser: Boolean = this.authService.SignIn(this.user);
  if (isValideUser)
  this.router.navigate(['/']);
  else
   /*  alert('Login ou mot de passe incorrecte!') */
  this.erreur=1;
}
}
