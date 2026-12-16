import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { LibroItem } from './libro-item';
import { Libro } from '../../models/libro';

describe('LibroItem', () => {
  let fixture: ComponentFixture<LibroItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LibroItem],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(LibroItem);
    fixture.componentRef.setInput('libro', new Libro('El Quijote', 'Cervantes', 520, 'Novela', '1'));
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('muestra los datos del libro', () => {
    const texto = (fixture.nativeElement as HTMLElement).textContent;
    expect(texto).toContain('El Quijote');
    expect(texto).toContain('Disponible');
    expect(texto).toContain('Novela');
  });

  it('emite togglePrestado y eliminar', () => {
    const componente = fixture.componentInstance;
    let prestado = 0;
    let eliminado = 0;
    componente.togglePrestado.subscribe(() => prestado++);
    componente.eliminar.subscribe(() => eliminado++);

    const botones = (fixture.nativeElement as HTMLElement).querySelectorAll('button');
    (botones[0] as HTMLButtonElement).click();
    (botones[1] as HTMLButtonElement).click();

    expect(prestado).toBe(1);
    expect(eliminado).toBe(1);
  });
});
