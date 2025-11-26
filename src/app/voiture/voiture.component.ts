import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Voiture } from '../model/voiture.model';
import { voitureService } from '../services/voiture.service';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-Voitures',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './voiture.component.html',
  styleUrl: './voiture.component.css'

})
export class voituresComponent implements OnInit {
  Voitures: Voiture[] = [];;
  sortedVoitures: Voiture[] = [];;
  
  // Variables pour le tri
  sortField: string = 'idVoiture';
  sortDirection: string = 'asc';
  
  constructor(private VoitureService: voitureService,public authService: AuthService, private router: Router) {}

  ngOnInit() {
    this.chargerVoitures();
  }

  chargerVoitures() {
    this.VoitureService.listevoitures().subscribe(prods => {
      console.log(prods);
      this.Voitures = prods;
      this.sortedVoitures = [...this.Voitures];
      this.sortVoitures();
    });
  }

  // Méthode pour trier les voitures
  sortVoitures() {
    if (!this.sortedVoitures) return;

    this.sortedVoitures.sort((a, b) => {
      let aValue: any;
      let bValue: any;

      switch (this.sortField) {
        case 'idVoiture':
          aValue = a.idVoiture;
          bValue = b.idVoiture;
          break;
        case 'nomVoiture':
          aValue = a.nomVoiture?.toLowerCase();
          bValue = b.nomVoiture?.toLowerCase();
          break;
        case 'prixVoiture':
          aValue = a.prixVoiture;
          bValue = b.prixVoiture;
          break;
        case 'dateCreation':
          aValue = new Date(a.dateCreation!).getTime();
          bValue = new Date(b.dateCreation!).getTime();
          break;
        case 'marque':
          aValue = a.marque?.nommarque?.toLowerCase();
          bValue = b.marque?.nommarque?.toLowerCase();
          break;
        default:
          return 0;
      }

      // Gestion des valeurs nulles ou undefined
      if (aValue == null) aValue = '';
      if (bValue == null) bValue = '';

      let comparison = 0;
      if (aValue > bValue) {
        comparison = 1;
      } else if (aValue < bValue) {
        comparison = -1;
      }

      return this.sortDirection === 'desc' ? comparison * -1 : comparison;
    });
  }

  // Méthode pour changer le champ de tri
  changeSort(field: string) {
    if (this.sortField === field) {
      // Inverser la direction si même champ
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      // Nouveau champ, direction ascendante par défaut
      this.sortField = field;
      this.sortDirection = 'asc';
    }
    this.sortVoitures();
  }

  // Méthode pour obtenir l'icône de tri
  getSortIcon(field: string): string {
    if (this.sortField !== field) {
      return '↕️'; // Double flèche si non trié
    }
    return this.sortDirection === 'asc' ? '↑' : '↓';
  }

  supprimerVoiture(voit: Voiture) {
    let conf = confirm("Etes-vous sûr ?");
    if (conf)
      this.VoitureService.supprimervoiture(voit.idVoiture!).subscribe(() => {
        console.log("Voiture supprimé");
        this.chargerVoitures();
      });
  }
  // Dans votre classe voituresComponent
setSortDirection(direction: string) {
  this.sortDirection = direction;
  this.sortVoitures();
}

resetSort() {
  this.sortField = 'idVoiture';
  this.sortDirection = 'asc';
  this.sortVoitures();
}

getSortFieldName(): string {
  const fieldNames: {[key: string]: string} = {
    'idVoiture': 'ID',
    'nomVoiture': 'Nom',
    'prixVoiture': 'Prix',
    'dateCreation': 'Date de création',
    'marque': 'Marque'
  };
  return fieldNames[this.sortField] || this.sortField;
}
}