// update-Voiture.component.ts
import { Component, OnInit } from '@angular/core';
import { AbstractControl, ValidationErrors, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Voiture } from '../model/voiture.model';
import { ActivatedRoute, Router } from '@angular/router';
import { voitureService } from '../services/voiture.service';
import { CommonModule } from '@angular/common';
import { Marque } from '../model/marque.model';

@Component({
  selector: 'app-update-Voiture',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './update-Voiture.component.html',
  styles: `
    .error-message {
      color: #dc3545;
      font-size: 0.875rem;
      margin-top: 0.25rem;
    }
    .is-invalid {
      border-color: #dc3545;
    }
    .is-valid {
      border-color: #28a745;
    }
  `,
})
export class UpdatevoitureComponent implements OnInit {
  currentVoiture = new Voiture();
  marques!: Marque[];
  message: string = '';
  myForm!: FormGroup;
  isLoading: boolean = false;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private voitureService: voitureService,
    private formBuilder: FormBuilder
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.loadMarques();
    this.loadVoiture();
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


  // Charger la voiture à modifier
  private loadVoiture(): void {
    const id = this.activatedRoute.snapshot.params['id'];
    this.voitureService.consultervoiture(id).subscribe({
      next: (voiture) => {
        this.currentVoiture = voiture;
        this.initializeForm();
        
      },
      error: (err) => {
        console.error('Erreur lors du chargement de la voiture:', err);
        this.message = 'Erreur lors du chargement de la voiture';
      }
    });
  }

  // Initialiser le formulaire réactif avec les données de la voiture
  private initializeForm(): void {
    this.myForm = this.formBuilder.group({
      idVoiture: [
        { value: this.currentVoiture.idVoiture, disabled: true }
      ],
      nomVoiture: [
        this.currentVoiture.nomVoiture,
        [
          Validators.required,
          Validators.pattern(/^[A-Za-z0-9\s-]+$/),
          Validators.minLength(2),
          Validators.maxLength(30)
        ]
      ],
      prixVoiture: [
        this.currentVoiture.prixVoiture,
        [
          Validators.required,
          Validators.min(1000),
          Validators.max(1000000)
        ]
      ],
      dateCreation: [
        this.formatDateForInput(this.currentVoiture.dateCreation),
        [
          Validators.required,
          this.validateDateNotFuture
        ]
      ],
      marque: [
        this.currentVoiture.marque?.idmarque || '',
        [Validators.required]
      ],
      
    });
  }

  // Formater la date pour l'input type="date"
  private formatDateForInput(date: Date | undefined): string {
    if (!date) return '';
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  // Validateur de date personnalisé  
  validateDateNotFuture(control: AbstractControl): ValidationErrors | null {
    const today = new Date();
    const inputDate = new Date(control.value);
    if (isNaN(inputDate.getTime())) return null;
    return inputDate > today ? { futureDate: true } : null;
  }

  // Mettre à jour la voiture
  updateVoiture(): void {
    if (this.myForm.valid) {
      this.isLoading = true;
      this.message = '';

      // Préparer l'objet voiture à partir du formulaire
      const formValue = this.myForm.value;
      const updatedVoiture: Voiture = {
        idVoiture: this.currentVoiture.idVoiture,
        nomVoiture: formValue.nomVoiture,
        prixVoiture: formValue.prixVoiture,
        dateCreation: new Date(formValue.dateCreation),
        marque: this.marques.find(m => m.idmarque == formValue.marque)
      };

      // Appel API pour mettre à jour la voiture
      this.voitureService.updatevoiture(updatedVoiture).subscribe({
        next: (voitureModifiee) => {
          this.isLoading = false;
          this.message = `✅ ${voitureModifiee.nomVoiture} modifiée avec succès!`;
          this.router.navigate(['voitures']);
          // Redirection après un court délai
          setTimeout(() => {
            this.router.navigate(['voitures']);
          }, 1500);
        },
        error: (err) => {
          console.error('Erreur lors de la mise à jour de la voiture:', err);
          this.message = '❌ Erreur lors de la mise à jour de la voiture';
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

  
}