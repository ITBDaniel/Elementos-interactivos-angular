import { Component } from '@angular/core';
import { Equipo, EquipoData } from '../equipo/equipo';

@Component({
  imports: [Equipo],
  selector: 'app-gallery-component',
  styleUrl: './gallery-component.css',
  templateUrl: './gallery-component.html',
})
export class GalleryComponent {
  equipos: EquipoData[] = [
    { nombre: 'All Gamers Global', imagen: '/gallery/All Gamers Global.avif' },
    { nombre: 'Falcons', imagen: '/gallery/Falcons.avif' },
    { nombre: 'Faze Esports', imagen: '/gallery/Faze Esports.avif' },
    { nombre: 'Furia', imagen: '/gallery/Furia.avif' },
    { nombre: 'Fut Esports', imagen: '/gallery/Fut Esports.avif' },
    { nombre: 'Gen.G', imagen: '/gallery/Gen.G.avif' },
    { nombre: 'Karmine Corp', imagen: '/gallery/Karmine Corp.avif' },
    { nombre: 'KC Pioneers', imagen: '/gallery/KC Pioneers.avif' },
    { nombre: 'm8', imagen: '/gallery/m8.avif' },
    { nombre: 'Man City Esports', imagen: '/gallery/Man City Esports.avif' },
    { nombre: 'Ninjas in Pyjamas', imagen: '/gallery/Ninjas in Pyjamas.avif' },
    { nombre: 'NRG', imagen: '/gallery/NRG.avif' },
    { nombre: 'PWR', imagen: '/gallery/PWR.avif' },
    { nombre: 'Shopify Rebellion', imagen: '/gallery/Shopify Rebellion.avif' },
    { nombre: 'Spacestation Gaming', imagen: '/gallery/Spacestation Gaming.avif' },
    { nombre: 'Team Heretics', imagen: '/gallery/Team Heretics.avif' },
    { nombre: 'Team Vitality', imagen: '/gallery/Team Vitality.avif' },
    { nombre: 'Twisted Minds', imagen: '/gallery/Twisted Minds.avif' },
    { nombre: 'Wildcard', imagen: '/gallery/Wildcard.avif' },
    { nombre: 'Wolves Esports', imagen: '/gallery/Wolves Esports.avif' },
  ];
}
