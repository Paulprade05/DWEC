import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Biblioteca } from '../../services/biblioteca';
import { CATEGORIAS, Libro } from '../../models/libro';

@Component({
  imports: [FormsModule],
  selector: 'app-crear',
  styleUrl: './crear.css',
  templateUrl: './crear.html',
})
export class Crear {
  private readonly biblio = inject(Biblioteca);

  readonly categorias = CATEGORIAS;

  titulo = '';
  autor = '';
  paginas: number | null = null;
  categoria = 'General';

  readonly errores = signal<{ titulo?: string; autor?: string; paginas?: string }>({});
  readonly guardado = signal(false);

  guardar(): void {
    this.guardado.set(false);
    const errores: { titulo?: string; autor?: string; paginas?: string } = {};
    const titulo = this.titulo.trim();
    const autor = this.autor.trim();
    const paginas = Number(this.paginas);

    if (!titulo) {
      errores.titulo = 'El título es obligatorio.';
    } else if (this.biblio.existeTitulo(titulo)) {
      errores.titulo = 'Ya existe un libro con ese título.';
    }
    if (!autor) {
      errores.autor = 'El autor es obligatorio.';
    }
    if (!Number.isInteger(paginas) || paginas < 1) {
      errores.paginas = 'Introduce un número de páginas válido (mínimo 1).';
    }

    this.errores.set(errores);
    if (Object.keys(errores).length > 0) {
      return;
    }

    this.biblio.aniadirLibro(new Libro(titulo, autor, paginas, this.categoria));
    this.guardado.set(true);
    this.titulo = '';
    this.autor = '';
    this.paginas = null;
    this.categoria = 'General';
  }
}
