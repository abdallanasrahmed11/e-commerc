import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from "@angular/router";
import { CategoriesService } from '../../core/services/categories.service';
import { Category } from '../../core/models/category.interface';
import { ProductsService } from '../../core/services/products.service';
import { Product } from '../../core/models/product.interface';
import { CardComponent } from '../../shared/ui/card/card.component';

@Component({
  selector: 'app-categories',
  imports: [RouterLink, CardComponent],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css',
})
export class CategoriesComponent implements OnInit{
  private readonly categoriesService = inject(CategoriesService);
  private readonly productsService = inject(ProductsService);
  private readonly activatedRoute = inject(ActivatedRoute);

  categories =signal<Category[]>([]);
  productList =signal<Product[]>([]);
  flag = signal<boolean>(true);


  ngOnInit(): void {
    this.getCategoriesData();
    this.activatedRoute.paramMap.subscribe(params => {
      const id = params.get('id');
  
      if (id) {
        this.getProductsByCategory(id);
        this.flag.set(false);
      } else {
        this.getCategoriesData();
        this.flag.set(true);
      }
    });
  }

  getProductsByCategory(id:string):void{
    this.productsService.getCategoryProducts(id).subscribe({
      next:(res)=>{
        console.log(res.data , "categoriesproduct");
        this.productList.set(res.data);
        
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }

  getCategoriesData():void{
    this.categoriesService.getAllCategories().subscribe({
      next:(res)=>{
        console.log(res , "categories");
        this.categories.set(res.data);
        
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }
}
