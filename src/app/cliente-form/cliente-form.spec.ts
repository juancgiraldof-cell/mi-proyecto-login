import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClienteFormcomponents } from './cliente-form';

describe('ClienteForm', () => {
  let component: ClienteFormcomponents;
  let fixture: ComponentFixture<ClienteFormcomponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClienteFormcomponents],
    }).compileComponents();

    fixture = TestBed.createComponent(ClienteFormcomponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
