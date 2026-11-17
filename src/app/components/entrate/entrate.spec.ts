import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Entrate } from './entrate';

describe('Entrate', () => {
  let component: Entrate;
  let fixture: ComponentFixture<Entrate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Entrate],
    }).compileComponents();

    fixture = TestBed.createComponent(Entrate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
