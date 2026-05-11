import { Component, OnInit } from '@angular/core';
import { Iproduct } from '../../models/IProduct.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-listing-product',
  templateUrl: './listing-product.component.html',
  styleUrls: ['./listing-product.component.scss'],
  
})


export class ListingProductComponent implements OnInit {

	isLoading: boolean = true;
	products: Iproduct[] = [];
	searchText: string = ''; // Lo que el usuario escribe
	// Variables de paginación
	currentPage: number = 1;
	itemsPerPage: number = 5; // Cuántos elementos ver por página

	  constructor(private _productoService: ProductService) {

	 }

	ngOnInit(): void {
		this.isLoading = true;
		this._productoService.getAllProducts().subscribe({
			next:(data) => { this.products = Array.isArray(data) ? data : [];
			this.isLoading = false;
			console.log('Productos obtenidos:', this.products);
			},
			error: (err) => console.error('Error al conectar con .NET', err),
			}
		);

	}
	// 1. Primero filtramos la lista original según el texto de búsqueda
	get filteredProducts() {
		return this.products.filter(p => 
		p.nombre.toLowerCase().includes(this.searchText.toLowerCase())
		);
	}
	// 2. Aplicamos la paginación SOBRE la lista ya filtrada
	get pagedProducts() {
		const startIndex = (this.currentPage - 1) * this.itemsPerPage;
		return this.filteredProducts.slice(startIndex, startIndex + this.itemsPerPage);
	}
	// 3. Calculamos el total de páginas basado en los resultados filtrados
	get totalPages(): number {
		return Math.ceil(this.filteredProducts.length / this.itemsPerPage);
	}
	
	// Cambiar de página
	setPage(page: number) {
		if (page >= 1 && page <= this.totalPages) {
		this.currentPage = page;
		}
	}
	// Importante: Reiniciar a la página 1 cuando el usuario escribe
	onSearchChange() {
		this.currentPage = 1;
	}
}
