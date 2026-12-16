import { Service, signal } from '@angular/core';
import { Libro } from '../models/libro';

interface LibroSerializado {
  id?: string;
  titulo: string;
  autor: string;
  paginas: number | string;
  categoria?: string;
  prestado?: boolean;
}

export interface CambiosLibro {
  titulo: string;
  autor: string;
  paginas: number;
  categoria: string;
}

@Service()
export class Biblioteca {
  private readonly claveStorage = 'biblioteca';
  private readonly _libros = signal<Libro[]>([]);

  readonly libros = this._libros.asReadonly();

  constructor() {
    if (!this.cargarDeStorage()) {
      this.restablecerDatos();
    }
  }

  getBiblioteca(): Libro[] {
    return this._libros();
  }

  setBiblioteca(biblioteca: Libro[]): void {
    this._libros.set(biblioteca);
    this.guardarEnStorage();
  }

  aniadirLibro(libro: Libro): void {
    this._libros.update((actual) => [...actual, libro]);
    this.guardarEnStorage();
  }

  borrarLibro(libro: Libro): void {
    this.borrarPorId(libro.id);
  }

  borrarPorId(id: string): void {
    this._libros.update((actual) => actual.filter((lib) => lib.id !== id));
    this.guardarEnStorage();
  }

  obtenerPorId(id: string): Libro | undefined {
    return this._libros().find((libro) => libro.id === id);
  }

  alternarPrestado(id: string): void {
    this._libros.update((actual) =>
      actual.map((libro) =>
        libro.id === id
          ? new Libro(libro.titulo, libro.autor, libro.paginas, libro.categoria, libro.id, !libro.prestado)
          : libro,
      ),
    );
    this.guardarEnStorage();
  }

  actualizarLibro(id: string, cambios: CambiosLibro): boolean {
    const existente = this.obtenerPorId(id);
    if (!existente) {
      return false;
    }
    this._libros.update((actual) =>
      actual.map((libro) =>
        libro.id === id
          ? new Libro(cambios.titulo, cambios.autor, cambios.paginas, cambios.categoria, libro.id, libro.prestado)
          : libro,
      ),
    );
    this.guardarEnStorage();
    return true;
  }

  existeTitulo(titulo: string, excluirId?: string): boolean {
    const buscado = titulo.trim().toLowerCase();
    return this._libros().some(
      (libro) => libro.id !== excluirId && libro.titulo.trim().toLowerCase() === buscado,
    );
  }

  restablecerDatos(): void {
    this.setBiblioteca([
      new Libro('El Quijote', 'Cervantes', 520, 'Novela', '1'),
      new Libro('La Celestina', 'Fernando de Rojas', 200, 'Teatro', '2'),
      new Libro('El señor de los Anillos', 'JRR Tolkien', 1200, 'Fantasía', '3'),
    ]);
  }

  cargarDeStorage(): boolean {
    const datosGuardados = window.sessionStorage.getItem(this.claveStorage);
    if (!datosGuardados) {
      return false;
    }

    try {
      const lista = JSON.parse(datosGuardados) as LibroSerializado[];
      if (!Array.isArray(lista)) {
        return false;
      }

      const librosCargados = lista.map(
        (item) =>
          new Libro(item.titulo, item.autor, item.paginas, item.categoria, item.id, item.prestado),
      );
      this._libros.set(librosCargados);
      return true;
    } catch {
      return false;
    }
  }

  private guardarEnStorage(): void {
    window.sessionStorage.setItem(this.claveStorage, JSON.stringify(this._libros()));
  }
}
