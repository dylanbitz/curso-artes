import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocentesXCursoComponent } from './docentes-xcurso.component';

describe('DocentesXCursoComponent', () => {
  let component: DocentesXCursoComponent;
  let fixture: ComponentFixture<DocentesXCursoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocentesXCursoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocentesXCursoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
