import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { Product } from '../model/product.model';
import { ProductService } from '../services/product.service';
import { ProductsComponent } from './products.component';

describe('ProductsComponent', () => {
  const products: Product[] = [
    { id: 1, name: 'Computer', price: 4300, quantity: 3, selected: true },
    { id: 2, name: 'Printer', price: 1200, quantity: 4, selected: false }
  ];
  let service: jasmine.SpyObj<ProductService>;
  let fixture: ComponentFixture<ProductsComponent>;

  beforeEach(() => {
    service = jasmine.createSpyObj('ProductService', ['getAllProducts', 'deleteProduct']);
    service.getAllProducts.and.returnValue(of(products));
    service.deleteProduct.and.returnValue(of(undefined));
    TestBed.configureTestingModule({
      imports: [ProductsComponent],
      providers: [{ provide: ProductService, useValue: service }]
    });
    fixture = TestBed.createComponent(ProductsComponent);
  });

  it('affiche une ligne par produit', () => {
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('tbody tr').length).toBe(2);
    expect(fixture.nativeElement.querySelectorAll('.bi-check-circle-fill').length).toBe(1);
  });

  it('supprime puis recharge la liste après confirmation', () => {
    spyOn(window, 'confirm').and.returnValue(true);
    fixture.detectChanges();
    fixture.nativeElement.querySelector('tbody button').click();
    expect(service.deleteProduct).toHaveBeenCalledOnceWith(products[0]);
    expect(service.getAllProducts).toHaveBeenCalledTimes(2);
  });

  it('ne supprime rien si la confirmation est annulée', () => {
    spyOn(window, 'confirm').and.returnValue(false);
    fixture.detectChanges();
    fixture.nativeElement.querySelector('tbody button').click();
    expect(service.deleteProduct).not.toHaveBeenCalled();
  });

  it('affiche un message si le backend ne répond pas', () => {
    spyOn(console, 'error');
    service.getAllProducts.and.returnValue(throwError(() => new Error('hors ligne')));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.alert-danger')).not.toBeNull();
  });
});
