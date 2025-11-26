import { Injectable } from '@angular/core';
import { Voiture } from '../model/voiture.model';
import { Marque } from '../model/marque.model';
import { Observable } from 'rxjs';
import { MarqueWrapper } from '../model/MarqueWrapped.model';
import { HttpClient, HttpHeaders } from '@angular/common/http';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class voitureService {
  apiURL = 'http://localhost:8080/voiture/api';
  apiURLmarque = 'http://localhost:8080/voiture/marque';
  
  constructor(private http: HttpClient) { }

  listevoitures(): Observable<Voiture[]> {
    return this.http.get<Voiture[]>(this.apiURL);
  }

  addvoiture(voiture: Voiture): Observable<Voiture> {
    return this.http.post<Voiture>(this.apiURL, voiture, httpOptions);
  }

  supprimervoiture(id: number): Observable<void> {
    const url = `${this.apiURL}/${id}`;
    return this.http.delete<void>(url);
  }

  consultervoiture(id: number): Observable<Voiture> {
    const url = `${this.apiURL}/${id}`;
    return this.http.get<Voiture>(url);
  }

  updatevoiture(voiture: Voiture): Observable<Voiture> {
    return this.http.put<Voiture>(this.apiURL, voiture, httpOptions);
  }

  listeMarque(): Observable<MarqueWrapper> {
    return this.http.get<MarqueWrapper>(`${this.apiURLmarque}?page=0&size=1000`);
  }

  rechercherParMarque(idmarque: number): Observable<Voiture[]> {
    const url = `${this.apiURL}/marque/${idmarque}`;
    return this.http.get<Voiture[]>(url);
  }

  rechercherParNom(nom: string): Observable<Voiture[]> {
    const url = `${this.apiURL}/voitsByName/${nom}`;
    return this.http.get<Voiture[]>(url);
  }

  ajoutermarque(marque: Marque): Observable<Marque> {
    // Pour une nouvelle marque, l'ID doit être null ou undefined
    if (marque.idmarque === 0) {
        marque.idmarque = null as any; // ou undefined
    }
    return this.http.post<Marque>(this.apiURLmarque, marque, httpOptions);
}

  


  
}