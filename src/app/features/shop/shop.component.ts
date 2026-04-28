
import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductsService } from '../../core/services/products.service';
import { CardComponent } from '../../shared/ui/card/card.component';
import { Product } from '../../core/models/product.interface';
import {NgxPaginationModule} from 'ngx-pagination';

@Component({
  selector: 'app-shop',
  imports: [CardComponent , NgxPaginationModule],
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.css',
})
export class ShopComponent implements OnInit{
  private readonly productsService = inject(ProductsService);
  productList = signal<Product[]>([]);
  pageSize = signal<number>(0);
  cp = signal<number>(0);
  total = signal<number>(0);


  ngOnInit(): void {
    this.getProductData(1);
  }

  getProductData(page:number):void{
    this.productsService.getAllProducts(page).subscribe({
      next:(res) => {
        console.log(res);
        this.productList.set(res.data);
        this.pageSize.set(res.metadata.limit);
        this.cp.set(res.metadata.currentPage);
        this.total.set(res.results);

      }
    })
  }
}
