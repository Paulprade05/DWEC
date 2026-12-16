export class Libro {
  readonly id: string;
  titulo: string;
  autor: string;
  paginas: number;
  prestado: boolean;
  categoria: string;

  constructor(
    titulo: string,
    autor: string,
    paginas: number | string,
    categoria = 'General',
    id: string = crypto.randomUUID(),
    prestado = false,
  ) {
    this.id = id;
    this.titulo = titulo;
    this.autor = autor;
    this.paginas = Number(paginas);
    this.categoria = categoria;
    this.prestado = Boolean(prestado);
  }

  describir(): string {
    return `${this.titulo} fue escrito por ${this.autor} y tiene ${this.paginas} páginas.`;
  }

  marcarPrestado(): string {
    this.prestado = true;
    return `"${this.titulo}" está prestado.`;
  }
}

export const CATEGORIAS = ['General', 'Novela', 'Teatro', 'Fantasía', 'Ensayo', 'Ciencia Ficción'];
