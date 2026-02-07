import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Quiz4 } from './quiz4';

describe('Quiz4', () => {
  let component: Quiz4;
  let fixture: ComponentFixture<Quiz4>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Quiz4]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Quiz4);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
