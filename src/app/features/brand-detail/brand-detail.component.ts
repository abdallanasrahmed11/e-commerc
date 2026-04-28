import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductsService } from '../../core/services/products.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product } from '../../core/models/product.interface';
import { CardComponent } from '../../shared/ui/card/card.component';

@Component({
  selector: 'app-brand-detail',
  imports: [RouterLink, CardComponent],
  templateUrl: './brand-detail.component.html',
  styleUrl: './brand-detail.component.css',
})
export class BrandDetailComponent implements OnInit{
  private readonly productsService = inject(ProductsService);
  private readonly activatedRoute = inject(ActivatedRoute);
  productList = signal<Product[]>([]);
  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((param)=>{
      this.getBrandProduct(param.get('id')!);
    })
  }

  getBrandProduct(id:string):void{
    this.productsService.getBrandProducts(id).subscribe({
      next:(res)=>{
        console.log(res);
        this.productList.set(res.data);
      }
    })
  }
}
