import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CamisasDestaque } from './camisas-destaque';

describe('CamisasDestaque', () => {
  let component: CamisasDestaque;
  let fixture: ComponentFixture<CamisasDestaque>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CamisasDestaque],
    }).compileComponents();

    fixture = TestBed.createComponent(CamisasDestaque);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
