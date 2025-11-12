import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Marque } from '../model/marque.model';
import { voitureService } from '../services/voiture.service';
import { UpdateMarqueComponent } from '../update-marque/update-marque.component';

@Component({
  selector: 'app-liste-marque',
  imports: [CommonModule,UpdateMarqueComponent],
  templateUrl: './liste-marque.component.html',
  styles: ``
})
export class ListeMarqueComponent implements OnInit{
  marques! : Marque[];
  ajout:boolean=true;
  updatedMarque:Marque = {"idmarque":0,"nommarque":""};
  constructor(private voitureService: voitureService) { }
ngOnInit(): void {
    this.marques =this.voitureService.listeMarques();
      console.log(this.marques);
    };
  marqueUpdated(marque: Marque){
    console.log("marque updated event",marque)
    this.voitureService.ajoutermarque(marque);
  }
  updateMarque(marque:Marque){
    this.updatedMarque =marque;
    this.ajout=false;
  }
  }

