import { Component, input } from '@angular/core';

export interface EquipoData {
  nombre: string,
  imagen: string
}

@Component({
  imports: [],
  selector: 'app-equipo',
  styleUrl: './equipo.css',
  templateUrl: './equipo.html',
})

export class Equipo {
  public equipo = input.required<EquipoData>()
}
