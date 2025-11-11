
import { Component } from '@angular/core';
import { Voiture } from '../model/voiture.model';
import { CommonModule } from '@angular/common';
import { voitureService } from '../services/voiture.service';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-voitures',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './voiture.component.html',
})
export class voituresComponent {
voitures :Voiture[];
constructor(private voitureService: voitureService,public authService: AuthService ) {
  this.voitures=[]

 }
 supprimervoiture(prod :Voiture){
 let conf = confirm("Etes-vous sûr ?");
if (conf)
this.voitureService.supprimervoiture(prod);
}
ngOnInit():void{
this.voitures = this.voitureService.listvoitures();
}
}

