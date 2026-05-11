import { Component, OnInit } from '@angular/core';
import { IProductsAvailable } from 'src/app/models/IProduct.model';
import { ProductService } from 'src/app/services/product.service';
import { ICartItem, ISale } from '../../models/ICard.model';
import { SaleService } from '../../services/sale.service';
import Swal from 'sweetalert2';
import { BusinessService } from 'src/app/services/business.service';
import { forkJoin } from 'rxjs';
import { IBusinessList } from 'src/app/models/IBusiness.model';


@Component({
  selector: 'app-add-sale',
  templateUrl: './add-sale.component.html',
  styleUrls: ['./add-sale.component.scss']
})
export class AddSaleComponent implements OnInit {

  productsAvailable: IProductsAvailable[] = [];

  cart: ICartItem[] = [];
  listProductsName: string[] = [];
  
  searchText: string = '';
  currentPage: number = 1;
	itemsPerPage: number = 5; // Cuántos elementos ver por página

  businessList: IBusinessList[] = []; // Aquí almacenaremos los negocios obtenidos de la API
  selectedBusinessId: number | null = null;

  constructor(
    private _productService: ProductService,
    private _saleService: SaleService,
    private _businessService: BusinessService
  ) { }

  ngOnInit(): void {
    forkJoin({
      products: this._productService.getAllProductsAvailable(),
      clients: this._businessService.getAllBusinesses()
    }).subscribe({
      next: ({ products, clients }) => {
        this.productsAvailable = products;
        console.log('Productos disponibles con precios:', this.productsAvailable);
        this.businessList = clients;
        console.log('Negocios obtenidos:', this.businessList);
      },
      error: (err) => console.error('Error al conectar con .NET', err)
    });
    
  }
    
  AddToCard(product: IProductsAvailable, quantity: string) {
    // El patrón ^[0-9]+$ significa: "desde el inicio hasta el fin solo se permiten dígitos del 0 al 9"
    const esEnteroValido = /^[0-9]+$/.test(quantity);

    if (!esEnteroValido) {
      Swal.fire('Cantidad inválida', 'Por favor, ingrese una cantidad válida (número entero positivo)', 'error');
      return;
    }
    const productoEnCarrito = this.productsAvailable.find(item => item.id === product.id);
    // Verificamos que no sea undefined y que haya stock suficiente
    if (productoEnCarrito) {
      if (parseInt(quantity) > productoEnCarrito.stock) {
        Swal.fire('Stock insuficiente', `Solo hay ${productoEnCarrito.stock} unidades disponibles de ${product.name}`, 'error');
        return;
      }
        productoEnCarrito.stock -= parseInt(quantity); // Reducimos el stock disponible
        this.cart.push({ 
          detalleVentaId: 0, // Se asignará después de crear la venta
          productoId: product.id,
          cantidad: parseInt(quantity),
          precioUnitario: product.price
        });
        this.listProductsName.push(product.name); // Agregamos el nombre a la lista de nombres
    } else {
        console.error("No se pudo encontrar el producto en la lista de disponibles.");
    }
  }

  	// 1. Primero filtramos la lista original según el texto de búsqueda
	get filteredProducts() {
		return this.productsAvailable.filter(p => 
		p.name.toLowerCase().includes(this.searchText.toLowerCase())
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

  onBusinessSelect(event: any) {
  const id = event.target.value;
  this.selectedBusinessId = parseInt(id);
  }

    // Esta lógica filtra el array cada vez que escribes
    get productosFiltrados() {
      return this.productsAvailable.filter(p => 
        p.name.toLowerCase().includes(this.searchText.toLowerCase())
      );
    }

    getBusinessName(): string {
      // Asegúrate de que la lista exista antes de buscar
      if (!this.businessList || !this.selectedBusinessId) {
        return 'No seleccionado';
      }

      // Buscamos el negocio correspondiente (usamos == por si uno es string y el otro number)
      const business = this.businessList.find(b => b.negocioId == this.selectedBusinessId);
      
      // Si lo encuentra devuelve el nombre, de lo contrario devuelve el texto por defecto
      return business ? business.nombre : 'No seleccionado';
    }

    seleccionar(producto: any) {
      this.searchText = producto.name; // Ponemos el nombre en el input
      // Aquí disparas tu lógica de agregar al carrito
    }

   deleteProductCart(p_product: ICartItem, index : number) {
    this.productsAvailable.find(p => p.id === p_product.productoId)!.stock += p_product.cantidad; // Devolvemos el stock al producto
    this.cart.splice(index, 1); // Eliminamos el producto del carrito
   } 

  finishSale(){
    if (!this.selectedBusinessId) {
      Swal.fire('Error', 'Por favor, seleccione un negocio para la venta', 'error');
      return;
    }
    if (this.cart.length === 0) {
      Swal.fire('Error', 'El carrito está vacío. Agregue productos antes de finalizar la venta.', 'error');
      return;
    }
      const saleData: ISale = {
      ventaId: 0, // Se asignará después de crear la venta
      fecha: new Date(),
      negocioId: this.selectedBusinessId!,
      detallesVentas: this.cart
    };
    console.log('Datos de la venta a crear:', saleData);
    this._saleService.createSale(saleData).subscribe({
      next: (response) => {
        Swal.fire('Venta creada', response.message, 'success');
        // Limpiar el carrito después de la venta
        this.cart = [];
        this.ngOnInit(); // Volver a cargar los productos disponibles para actualizar el stock
      },
      error: (err) => {
        Swal.fire('Error', 'No se pudo crear la venta', 'error');
        console.error('Error al crear la venta:', err);
      }
    });
    }
    
  

}
