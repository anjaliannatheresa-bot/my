import { ComponentFixture, TestBed } from '@angular/core/testing';

import { quiz1 } from './quiz1';

describe('quiz1', () => {
  let component: quiz1;
  let fixture: ComponentFixture<quiz1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [quiz1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(quiz1);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
