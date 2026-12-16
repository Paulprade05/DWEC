import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Crear } from './crear';
import { Biblioteca } from '../../services/biblioteca';

describe('Crear', () => {
  let fixture: ComponentFixture<Crear>;
  let componente: Crear;
  let servicio: Biblioteca;

  beforeEach(async () => {
    sessionStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Crear],
    }).compileComponents();

    fixture = TestBed.createComponent(Crear);
    componente = fixture.componentInstance;
    servicio = TestBed.inject(Biblioteca);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(componente).toBeTruthy();
  });

  it('rechaza datos invalidos', () => {
    componente.guardar();
    const errores = componente.errores();
    expect(errores.titulo).toBeDefined();
    expect(errores.autor).toBeDefined();
    expect(errores.paginas).toBeDefined();
    expect(servicio.libros().length).toBe(3);
  });

  it('rechaza titulos duplicados sin distinguir mayusculas', () => {
    componente.titulo = 'el quijote';
    componente.autor = 'Alguien';
    componente.paginas = 10;
    componente.guardar();
    expect(componente.errores().titulo).toBe('Ya existe un libro con ese título.');
    expect(servicio.libros().length).toBe(3);
  });

  it('guarda un libro valido con su categoria', () => {
    componente.titulo = 'Nuevo';
    componente.autor = 'Autor';
    componente.paginas = 100;
    componente.categoria = 'Ensayo';
    componente.guardar();
    expect(servicio.libros().length).toBe(4);
    expect(servicio.libros()[3].categoria).toBe('Ensayo');
    expect(componente.guardado()).toBe(true);
  });
});
