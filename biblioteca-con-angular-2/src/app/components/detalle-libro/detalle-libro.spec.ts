import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter, Router } from '@angular/router';
import { of } from 'rxjs';
import { DetalleLibro } from './detalle-libro';
import { Biblioteca } from '../../services/biblioteca';

function configurar(id: string) {
  return TestBed.configureTestingModule({
    imports: [DetalleLibro],
    providers: [
      provideRouter([]),
      {
        provide: ActivatedRoute,
        useValue: {
          paramMap: of(convertToParamMap({ id })),
          snapshot: { paramMap: convertToParamMap({ id }) },
        },
      },
    ],
  }).compileComponents();
}

describe('DetalleLibro', () => {
  let fixture: ComponentFixture<DetalleLibro>;

  beforeEach(() => {
    sessionStorage.clear();
  });

  describe('con id existente', () => {
    beforeEach(async () => {
      await configurar('1');
      fixture = TestBed.createComponent(DetalleLibro);
      await fixture.whenStable();
    });

    it('should create', () => {
      expect(fixture.componentInstance).toBeTruthy();
    });

    it('muestra la ficha con describir()', () => {
      const el = fixture.nativeElement as HTMLElement;
      expect(el.textContent).toContain('El Quijote');
      expect(el.querySelector('#descripcion')?.textContent).toContain('El Quijote fue escrito por Cervantes y tiene 520 páginas.');
    });

    it('edita y guarda los cambios', async () => {
      const componente = fixture.componentInstance;
      componente.editar();
      componente.titulo = 'Don Quijote';
      componente.guardar();
      await fixture.whenStable();
      expect(TestBed.inject(Biblioteca).obtenerPorId('1')?.titulo).toBe('Don Quijote');
      expect(componente.editando()).toBe(false);
    });

    it('rechaza un titulo duplicado al editar', () => {
      const componente = fixture.componentInstance;
      componente.editar();
      componente.titulo = 'la celestina';
      componente.guardar();
      expect(componente.errores().titulo).toBe('Ya existe un libro con ese título.');
      expect(componente.editando()).toBe(true);
    });

    it('elimina y redirige a consultar', async () => {
      const router = TestBed.inject(Router);
      const navegar = vi.spyOn(router, 'navigate').mockResolvedValue(true);
      vi.spyOn(window, 'confirm').mockReturnValue(true);
      fixture.componentInstance.eliminar();
      expect(TestBed.inject(Biblioteca).obtenerPorId('1')).toBeUndefined();
      expect(navegar).toHaveBeenCalledWith(['/consultar']);
    });
  });

  describe('con id inexistente', () => {
    it('muestra el aviso', async () => {
      await configurar('999');
      fixture = TestBed.createComponent(DetalleLibro);
      await fixture.whenStable();
      const el = fixture.nativeElement as HTMLElement;
      expect(el.querySelector('#noEncontrado')?.textContent).toContain('No se encontró ningún libro con ese ID.');
    });
  });
});
