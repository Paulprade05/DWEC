import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { map } from 'rxjs';
import { Biblioteca } from '../../services/biblioteca';
import { CATEGORIAS } from '../../models/libro';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-detalle-libro',
  styleUrl: './detalle-libro.css',
  templateUrl: './detalle-libro.html',
})
export class DetalleLibro {
  private readonly biblio = inject(Biblioteca);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  private readonly id = toSignal(this.route.paramMap.pipe(map((params) => params.get('id') ?? '')), {
    initialValue: this.route.snapshot.paramMap.get('id') ?? '',
  });

  readonly categorias = CATEGORIAS;
  readonly libro = computed(() => {
    this.biblio.libros();
    return this.biblio.obtenerPorId(this.id());
  });

  readonly editando = signal(false);
  readonly errores = signal<{ titulo?: string; autor?: string; paginas?: string }>({});

  titulo = '';
  autor = '';
  paginas: number | null = null;
  categoria = 'General';

  alternar(): void {
    this.biblio.alternarPrestado(this.id());
  }

  editar(): void {
    const libro = this.libro();
    if (!libro) {
      return;
    }
    this.titulo = libro.titulo;
    this.autor = libro.autor;
    this.paginas = libro.paginas;
    this.categoria = libro.categoria;
    this.errores.set({});
    this.editando.set(true);
  }

  cancelar(): void {
    this.errores.set({});
    this.editando.set(false);
  }

  guardar(): void {
    const errores: { titulo?: string; autor?: string; paginas?: string } = {};
    const titulo = this.titulo.trim();
    const autor = this.autor.trim();
    const paginas = Number(this.paginas);

    if (!titulo) {
      errores.titulo = 'El título es obligatorio.';
    } else if (this.biblio.existeTitulo(titulo, this.id())) {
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

    this.biblio.actualizarLibro(this.id(), { titulo, autor, paginas, categoria: this.categoria });
    this.editando.set(false);
  }

  eliminar(): void {
    const libro = this.libro();
    if (libro && window.confirm(`¿Seguro que quieres eliminar "${libro.titulo}"?`)) {
      this.biblio.borrarLibro(libro);
      this.router.navigate(['/consultar']);
    }
  }
}
