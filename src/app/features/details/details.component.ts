import { Params } from './../../../../node_modules/@types/express-serve-static-core/index.d';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../core/services/products.service';
import { Product } from '../../core/models/product.interface';
import { CardComponent } from '../../shared/ui/card/card.component';

@Component({
  selector: 'app-details',
  imports: [CardComponent],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css',
})
export class DetailsComponent implements OnInit{
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly productsService = inject(ProductsService);
  productDetail = signal<Product>({} as Product);
  relatedProducts = signal<Product[]>([]);
  activeImage = signal<string>('');
  selectedTab = signal<'details' | 'reviews' | 'shipping'>('details');

changeTab(tab: 'details' | 'reviews' | 'shipping') {
  this.selectedTab.set(tab);
}

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((params)=>{
     // params.get('id');
      this.getProductDetails( params.get('id')!)
      
    })
  }

  getProductDetails(id:string):void{
    this.productsService.getSpecificProduct(id).subscribe({
      next:(res)=>{
        console.log(res.data);
        this.productDetail.set(res.data);
        this.activeImage.set(res.data.imageCover);
        this.getRelatedProducts(res.data.category._id, id);
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }

  changeActiveImage(imgUrl: string): void {
    this.activeImage.set(imgUrl);
  }

  getRelatedProducts(categoryId: string, currentProductId: string) {
    this.productsService.getAllProducts().subscribe({
      next: (res) => {
        // الفلترة: بنجيب اللي ليهم نفس الكاتيجورى، وبنشيل المنتج الحالي من القائمة
        const filtered = res.data.filter((p: any) => 
          p.category._id === categoryId && p.id !== currentProductId
        );
        
        // بناخد أول 5 منتجات بس عشان الشكل يكون متناسق كما فى الصورة
        this.relatedProducts.set(filtered.slice(0, 5));
      }
    });
  }
}
