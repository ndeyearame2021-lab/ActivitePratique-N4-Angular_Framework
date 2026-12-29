import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Product } from '../model/product.model';
import { ProductService } from './product.service';

describe('ProductService', () => {
  const product: Product = { id: 1, name: 'Computer', price: 4300, quantity: 3, selected: true };
  let service: ProductService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(ProductService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('récupère la liste des produits', () => {
    let result: Product[] | undefined;
    service.getAllProducts().subscribe(products => (result = products));
    http.expectOne({ method: 'GET', url: 'http://localhost:8083/products' }).flush([product]);
    expect(result).toEqual([product]);
  });

  it('envoie une requête DELETE avec l’id du produit', () => {
    service.deleteProduct(product).subscribe();
    http.expectOne({ method: 'DELETE', url: 'http://localhost:8083/products/1' }).flush(null);
  });
});
