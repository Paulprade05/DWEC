import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Consultar } from './consultar';
import { Biblioteca } from '../../services/biblioteca';

describe('Consultar', () => {
  let fixture: ComponentFixture<Consultar>;

  beforeEach(async () => {
    sessionStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Consultar],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Consultar);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('muestra el contador de resultados', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('#contador')?.textContent).toContain('Mostrando 3 de 3 libros');
    expect(el.querySelectorAll('app-libro-item').length).toBe(3);
  });

  it('alterna el prestamo desde el componente hijo', async () => {
    const servicio = TestBed.inject(Biblioteca);
    fixture.componentInstance.alternar(servicio.obtenerPorId('1')!);
    await fixture.whenStable();
    expect(servicio.obtenerPorId('1')?.prestado).toBe(true);
  });

  it('elimina tras confirmar', async () => {
    const servicio = TestBed.inject(Biblioteca);
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    fixture.componentInstance.eliminar(servicio.obtenerPorId('1')!);
    await fixture.whenStable();
    expect(servicio.libros().length).toBe(2);
  });

  it('no elimina si se cancela', () => {
    const servicio = TestBed.inject(Biblioteca);
    vi.spyOn(window, 'confirm').mockReturnValue(false);
    fixture.componentInstance.eliminar(servicio.obtenerPorId('1')!);
    expect(servicio.libros().length).toBe(3);
  });
});
