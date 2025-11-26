import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormsModule, ValidationErrors } from '@angular/forms';
import { Voiture } from '../model/voiture.model';
import { voitureService } from '../services/voiture.service';
import { Router } from '@angular/router';
import { Marque } from '../model/marque.model';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-voiture',
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './add-voiture.component.html',
})
export class AddvoituresComponent implements OnInit {
  newvoiture = new Voiture();
  marques!: Marque[];
  message: string = '';
  myForm!: FormGroup;
  isLoading: boolean = false;
  newIdMarque!: number;

  constructor(
    private voitureService: voitureService,
    private router: Router,
    private formBuilder: FormBuilder
  ) {}

  ngOnInit(): void {
    this.loadMarques();
    this.initializeForm();
  }

  // Charger les marques depuis l'API
  private loadMarques(): void {
  this.voitureService.listeMarque().subscribe({
    next: (marqueWrapper) => {
      // Récupération
      this.marques = marqueWrapper._embedded.marques;
      
      // Tri alphabétique par nommarque
      this.marques.sort((a, b) => a.nommarque.localeCompare(b.nommarque));
      
      console.log('Marques triées :', this.marques);
    },
    error: (err) => {
      console.error('Erreur lors du chargement des marques:', err);
      this.message = 'Erreur lors du chargement des marques';
    }
  });
}


  // Initialiser le formulaire réactif
  private initializeForm(): void {
    this.myForm = this.formBuilder.group({
      nomVoiture: [
        '', 
        [
          Validators.required, 
          Validators.pattern(/^[A-Za-z0-9\s-]+$/), 
          Validators.minLength(2), 
          Validators.maxLength(30)
        ]
      ],
      prixVoiture: [
        '', 
        [
          Validators.required, 
          Validators.min(100), 
          Validators.max(1000000)
        ]
      ],
      dateCreation: [
        '', 
        [
          Validators.required, 
          this.validateDateNotFuture
        ]
      ],
      marque: [
        '', 
        [Validators.required]
      ]
    });
  }

  // Validateur de date personnalisé
  validateDateNotFuture(control: AbstractControl): ValidationErrors | null {
    const today = new Date();
    const inputDate = new Date(control.value);
    if (isNaN(inputDate.getTime())) return null;
    return inputDate > today ? { futureDate: true } : null;
  }

  // Ajouter une nouvelle voiture
  addvoiture(): void {
    if (this.myForm.valid) {
      this.isLoading = true;
      this.message = '';

      // Préparer l'objet voiture à partir du formulaire
      const formValue = this.myForm.value;
      const newVoiture: Voiture = {
        nomVoiture: formValue.nomVoiture,
        prixVoiture: formValue.prixVoiture,
        dateCreation: new Date(formValue.dateCreation),
        marque: this.marques.find(m => m.idmarque == formValue.marque)
      };

      // Appel API pour ajouter la voiture
      this.voitureService.addvoiture(newVoiture).subscribe({
        next: (voitureCree) => {
          this.isLoading = false;
          this.message = `✅ ${voitureCree.nomVoiture} ajoutée avec succès!`;
          
          // ⭐ Redirection immédiate vers la page principale
          this.router.navigate(['voitures']);
        },
        error: (err) => {
          console.error('Erreur lors de l\'ajout de la voiture:', err);
          this.message = '❌ Erreur lors de l\'ajout de la voiture';
          this.isLoading = false;
        }
      });
    } else {
      this.message = '❌ Formulaire invalide. Veuillez corriger les erreurs.';
      // Marquer tous les champs comme touchés pour afficher les erreurs
      Object.keys(this.myForm.controls).forEach(key => {
        const control = this.myForm.get(key);
        control?.markAsTouched();
      });
    }
  }

  // Réinitialiser le formulaire
  resetForm(): void {
    this.myForm.reset();
    this.message = '';
  }

  
}