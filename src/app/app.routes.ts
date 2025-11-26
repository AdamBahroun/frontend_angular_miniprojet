import { Routes } from '@angular/router';
import { voituresComponent } from './voiture/voiture.component';
import { AddvoituresComponent } from './add-voiture/add-voiture.component';
import { UpdatevoitureComponent } from './update-voiture/update-voiture.component';
import { RechercheParMarqueComponent } from './recherche-par-marque/recherche-par-marque.component';
import { RechercheParNomComponent } from './recherche-par-nom/recherche-par-nom.component';
import { LoginComponent } from './login/login.component';
import { ForbiddenComponent } from './forbidden/forbidden.component';
import { voitureGuard } from './voiture.guard';
import { ListemarquesComponent } from './liste-marque/liste-marque.component';

export const routes: Routes = [
    {path: "voitures", component : voituresComponent},
    {path: "add-voitures", component : AddvoituresComponent,canActivate:[voitureGuard]},
    {path: "updatevoiture/:id", component: UpdatevoitureComponent},
    {path: "rechercheParMarque", component : RechercheParMarqueComponent},
    {path: "rechercheParNom", component : RechercheParNomComponent},
    {path:  "login", component: LoginComponent},
    {path:  'app-forbidden', component: ForbiddenComponent},
    {path: "listemarque",component: ListemarquesComponent},
    {path: "", redirectTo: "voitures", pathMatch: "full"}
    


];
