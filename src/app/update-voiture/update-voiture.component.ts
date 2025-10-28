import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { voitureService } from '../services/voiture.service';
import { Voiture } from '../model/voiture.model';
import { Marque } from '../model/marque.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update-voiture',
  imports: [FormsModule,CommonModule,ReactiveFormsModule],
  templateUrl: './update-voiture.component.html'
})
export class UpdatevoitureComponent implements OnInit {
  myForm!: FormGroup;
  currentvoiture = new Voiture();
  marques!: Marque[];
  updatedMarqueId!: number;
  message = '';

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private voitureService: voitureService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.marques = this.voitureService.listeMarques();
    this.currentvoiture = this.voitureService.consultervoiture(this.activatedRoute.snapshot.params['id']);
    this.updatedMarqueId = this.currentvoiture.marque!.idmarque;

    this.myForm = this.fb.group({
      idvoiture: [{ value: this.currentvoiture.idvoiture, disabled: true }],
      nomvoiture: [this.currentvoiture.nomvoiture, [Validators.required, Validators.pattern(/^[A-Za-z0-9\s-]+$/), Validators.minLength(2), Validators.maxLength(30)]],
      prixvoiture: [this.currentvoiture.prixvoiture, [Validators.required, Validators.min(100), Validators.max(1000000)]],
      dateCreation: [this.currentvoiture.dateCreation, [Validators.required, this.validateDateNotFuture]],
      marque: [this.updatedMarqueId, [Validators.required]],
      email: [this.currentvoiture.email, [Validators.required, Validators.email]]
    });
  }

  validateDateNotFuture(control: AbstractControl): ValidationErrors | null {
    const today = new Date();
    const inputDate = new Date(control.value);
    if (isNaN(inputDate.getTime())) return null;
    return inputDate > today ? { futureDate: true } : null;
  }

  updatevoiture() {
    if (this.myForm.valid) {
      this.currentvoiture.nomvoiture = this.myForm.get('nomvoiture')?.value;
      this.currentvoiture.prixvoiture = this.myForm.get('prixvoiture')?.value;
      this.currentvoiture.dateCreation = this.myForm.get('dateCreation')?.value;
      this.currentvoiture.email = this.myForm.get('email')?.value;
      this.currentvoiture.marque = this.voitureService.consulterMarque(this.myForm.get('marque')?.value);
      this.voitureService.updatevoiture(this.currentvoiture);
      this.router.navigate(['voitures']);
    } else {
      this.message = '❌ Formulaire invalide. Veuillez corriger les erreurs.';
    }
  }
}
