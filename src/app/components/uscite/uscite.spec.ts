import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Uscite } from './uscite';

describe('Uscite', () => {
  let component: Uscite;
  let fixture: ComponentFixture<Uscite>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Uscite],
    }).compileComponents();

    fixture = TestBed.createComponent(Uscite);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
