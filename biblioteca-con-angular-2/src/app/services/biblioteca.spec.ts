import { TestBed } from '@angular/core/testing';
import { Biblioteca } from './biblioteca';
import { Libro } from '../models/libro';

describe('Biblioteca', () => {
  let service: Biblioteca;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(Biblioteca);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('carga los tres libros iniciales', () => {
    expect(service.libros().length).toBe(3);
  });

  it('aniade y borra por id', () => {
    const libro = new Libro('Nuevo', 'Autor', 10);
    service.aniadirLibro(libro);
    expect(service.libros().length).toBe(4);
    service.borrarLibro(libro);
    expect(service.libros().length).toBe(3);
    expect(service.obtenerPorId(libro.id)).toBeUndefined();
  });

  it('alternarPrestado cambia el estado y lo guarda en sessionStorage', () => {
    expect(service.obtenerPorId('1')?.prestado).toBe(false);
    service.alternarPrestado('1');
    expect(service.obtenerPorId('1')?.prestado).toBe(true);
    const guardado = JSON.parse(sessionStorage.getItem('biblioteca')!);
    expect(guardado.find((l: Libro) => l.id === '1').prestado).toBe(true);
    service.alternarPrestado('1');
    expect(service.obtenerPorId('1')?.prestado).toBe(false);
  });

  it('obtenerPorId devuelve el libro correcto o undefined', () => {
    expect(service.obtenerPorId('2')?.titulo).toBe('La Celestina');
    expect(service.obtenerPorId('999')).toBeUndefined();
  });

  it('actualizarLibro modifica titulo, autor, paginas y categoria', () => {
    const resultado = service.actualizarLibro('1', {
      titulo: 'Don Quijote',
      autor: 'Miguel de Cervantes',
      paginas: 600,
      categoria: 'Ensayo',
    });
    expect(resultado).toBe(true);
    const libro = service.obtenerPorId('1')!;
    expect(libro.titulo).toBe('Don Quijote');
    expect(libro.autor).toBe('Miguel de Cervantes');
    expect(libro.paginas).toBe(600);
    expect(libro.categoria).toBe('Ensayo');
    expect(service.actualizarLibro('999', { titulo: 'a', autor: 'b', paginas: 1, categoria: 'General' })).toBe(false);
  });

  it('existeTitulo detecta duplicados sin distinguir mayusculas ni espacios', () => {
    expect(service.existeTitulo('  el quijote ')).toBe(true);
    expect(service.existeTitulo('EL QUIJOTE')).toBe(true);
    expect(service.existeTitulo('Otro libro')).toBe(false);
    expect(service.existeTitulo('el quijote', '1')).toBe(false);
  });

  it('conserva id y categoria al recargar desde sessionStorage', () => {
    service.aniadirLibro(new Libro('Persistente', 'Autor', 5, 'Teatro', 'abc'));
    TestBed.resetTestingModule();
    const otro = TestBed.inject(Biblioteca);
    const libro = otro.obtenerPorId('abc');
    expect(libro?.categoria).toBe('Teatro');
    expect(libro?.titulo).toBe('Persistente');
  });
});
