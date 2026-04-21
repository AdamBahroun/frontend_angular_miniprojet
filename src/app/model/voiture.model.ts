import { Image } from './image.model';

export class Voiture {
    idVoiture?: number;
    nomVoiture?: string;
    prixVoiture?: number;
    dateCreation?: Date;
    idMarque?: number;
    nomMarque?: string;
    images?: Image[];
    imageStr?: string;
}