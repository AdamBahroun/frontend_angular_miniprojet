import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormsModule, NgModel, ValidationErrors } from '@angular/forms';
import { Voiture } from '../model/voiture.model';
import { voitureService } from '../services/voiture.service';
import { Router } from '@angular/router';
import { Marque } from '../model/marque.model';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
@Component({
  selector: 'app-add-voiture',
  imports: [FormsModule,CommonModule,ReactiveFormsModule],
  templateUrl: './add-voiture.component.html',
})
export class AddvoituresComponent implements OnInit{
  newvoiture= new Voiture();
  newMarque!: Marque;
  newIdMarque!:number;
  marques! :Marque[];
  message!:String;
  myForm!: FormGroup;
  constructor(private voitureService: voitureService,private router :Router,private formBuilder: FormBuilder){


  }
  addvoiture(){
//console.log(this.newvoiture);
this.voitureService.addvoiture(this.newvoiture);
//this.message =this.newvoiture.nomvoiture+" ajouter avec succée"
this.newMarque =
this.voitureService.consulterMarque(this.newIdMarque);
this.newvoiture.marque = this.newMarque;
this.router.navigate(['voitures']);  

}

  ngOnInit(): void {
    this.marques=this.voitureService.listeMarques();
    this.myForm = this.formBuilder.group({
    idvoiture: ['', [Validators.required, Validators.pattern(/^[0-9]+$/), Validators.minLength(1), Validators.maxLength(6)]],
    nomvoiture: ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9\s-]+$/), Validators.minLength(2), Validators.maxLength(30)]],
   dateCreation: ['', [Validators.required, this.validateDateNotFuture]],
    marque: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(20)]],
    prixvoiture: ['', [Validators.required, Validators.min(100), Validators.max(1000000)]],
    email: ['', [Validators.required, Validators.email]]
});

  }
validateDateNotFuture(control: AbstractControl): ValidationErrors | null {
    const today = new Date();
    const inputDate = new Date(control.value);
    if (isNaN(inputDate.getTime())) return null;
    return inputDate > today ? { futureDate: true } : null;
  }
}
