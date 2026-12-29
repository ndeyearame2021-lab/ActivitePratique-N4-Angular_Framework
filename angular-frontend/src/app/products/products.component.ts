import { Component, OnInit } from '@angular/core';
import { Product } from '../model/product.model';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit {
  // undefined tant que le backend n'a pas répondu
  products?: Product[];
  errorMessage = '';

  // Injection de dépendances par le constructeur
  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.getAllProducts();
  }

  getAllProducts(): void {
    this.errorMessage = '';
    this.productService.getAllProducts().subscribe({
      next: products => (this.products = products),
      error: err => {
        console.error(err);
        this.errorMessage = 'Impossible de charger les produits. Vérifiez que le backend est démarré sur le port 8083.';
      }
    });
  }

  handleDelete(product: Product): void {
    if (!confirm(`Êtes-vous sûr de vouloir supprimer « ${product.name} » ?`)) {
      return;
    }
    this.productService.deleteProduct(product).subscribe({
      next: () => this.getAllProducts(),
      error: err => {
        console.error(err);
        this.errorMessage = 'La suppression a échoué.';
      }
    });
  }
}
