import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Inicio } from './inicio';
import { Biblioteca } from '../../services/biblioteca';

describe('Inicio', () => {
  beforeEach(async () => {
    sessionStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Inicio],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Inicio);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('muestra los contadores reactivos', async () => {
    const fixture = TestBed.createComponent(Inicio);
    const servicio = TestBed.inject(Biblioteca);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('#total')?.textContent).toContain('3');
    expect(el.querySelector('#disponibles')?.textContent).toContain('3');
    expect(el.querySelector('#prestados')?.textContent).toContain('0');

    servicio.alternarPrestado('1');
    await fixture.whenStable();
    expect(el.querySelector('#disponibles')?.textContent).toContain('2');
    expect(el.querySelector('#prestados')?.textContent).toContain('1');
  });
});
