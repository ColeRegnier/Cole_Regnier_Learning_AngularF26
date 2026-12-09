import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatConfirm } from './mat-confirm';

describe('MatConfirm', () => {
  let component: MatConfirm;
  let fixture: ComponentFixture<MatConfirm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MatConfirm],
    }).compileComponents();

    fixture = TestBed.createComponent(MatConfirm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
