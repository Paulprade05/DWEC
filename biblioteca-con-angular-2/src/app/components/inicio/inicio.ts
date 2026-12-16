import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Biblioteca } from '../../services/biblioteca';

@Component({
  imports: [RouterLink],
  selector: 'app-inicio',
  styleUrl: './inicio.css',
  templateUrl: './inicio.html',
})
export class Inicio {
  private readonly biblio = inject(Biblioteca);

  readonly total = computed(() => this.biblio.libros().length);
  readonly disponibles = computed(() => this.biblio.libros().filter((libro) => !libro.prestado).length);
  readonly prestados = computed(() => this.biblio.libros().filter((libro) => libro.prestado).length);
}
