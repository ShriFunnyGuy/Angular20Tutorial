import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReactiveStudent } from './reactive-student';

describe('ReactiveStudent', () => {
  let component: ReactiveStudent;
  let fixture: ComponentFixture<ReactiveStudent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveStudent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReactiveStudent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
