import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Biblioteca } from '../../services/biblioteca';
import { Libro } from '../../models/libro';
import { LibroItem } from '../libro-item/libro-item';

@Component({
  selector: 'app-consultar',
  imports: [FormsModule, LibroItem],
  templateUrl: './consultar.html',
  styleUrl: './consultar.css',
})
export class Consultar {
  private readonly biblio = inject(Biblioteca);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly autorInput = signal('');
  readonly tituloInput = signal('');
  readonly estadoInput = signal('');

  readonly filtroAutor = signal('');
  readonly filtroTitulo = signal('');
  readonly filtroEstado = signal('');

  readonly todosLosLibros = this.biblio.libros;

  readonly librosFiltrados = computed(() => {
    const fAutor = this.filtroAutor().toLowerCase();
    const fTitulo = this.filtroTitulo().toLowerCase();
    const fEstado = this.filtroEstado();

    return this.todosLosLibros().filter((libro) => {
      const autor = String(libro.autor).toLowerCase();
      const titulo = String(libro.titulo).toLowerCase();

      const coincideAutor = fAutor === '' || autor.includes(fAutor);
      const coincideTitulo = fTitulo === '' || titulo.includes(fTitulo);
      const coincideEstado =
        fEstado === '' ||
        (fEstado === 'disponible' && !libro.prestado) ||
        (fEstado === 'prestado' && libro.prestado);

      return coincideAutor && coincideTitulo && coincideEstado;
    });
  });

  constructor() {
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      const autor = params.get('autor') ?? '';
      const titulo = params.get('titulo') ?? '';
      const estado = params.get('estado') ?? '';
      this.filtroAutor.set(autor);
      this.filtroTitulo.set(titulo);
      this.filtroEstado.set(estado);
      this.autorInput.set(autor);
      this.tituloInput.set(titulo);
      this.estadoInput.set(estado);
    });
  }

  buscar(): void {
    const autor = this.autorInput().trim();
    const titulo = this.tituloInput().trim();
    const estado = this.estadoInput();

    const queryParams: Record<string, string> = {};
    if (autor) queryParams['autor'] = autor;
    if (titulo) queryParams['titulo'] = titulo;
    if (estado) queryParams['estado'] = estado;

    this.router.navigate(['/consultar'], { queryParams });
  }

  limpiar(): void {
    this.autorInput.set('');
    this.tituloInput.set('');
    this.estadoInput.set('');
    this.router.navigate(['/consultar']);
  }

  alternar(libro: Libro): void {
    this.biblio.alternarPrestado(libro.id);
  }

  eliminar(libro: Libro): void {
    if (window.confirm(`¿Seguro que quieres eliminar "${libro.titulo}"?`)) {
      this.biblio.borrarLibro(libro);
    }
  }
}
