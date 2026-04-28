import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CategoriesService } from '../../core/services/categories.service';

@Component({
  selector: 'app-subcategories',
  imports: [],
  templateUrl: './subcategories.component.html',
  styleUrl: './subcategories.component.css',
})
export class SubcategoriesComponent implements OnInit{
  private readonly _activatedRoute = inject(ActivatedRoute);
  private readonly categoriesService = inject(CategoriesService);
  subcategories = signal<any[]>([]);
  categoryName = signal<string>('Loading...');

  ngOnInit(): void {
    this._activatedRoute.paramMap.subscribe({
      next: (params) => {
        const catId = params.get('id');
        this.categoryName.set(params.get('slug')!);
        console.log(params.get('slug'),'slug');
        
        console.log(this.categoryName(),'cat');
        
        if (catId) {
          this.loadSubcategories(catId);
        }
      }
    });
    
  }

  loadSubcategories(id: string) {
    this.categoriesService.getAllSubcategoryInCategory(id).subscribe({
      next: (res) => {
        this.subcategories.set(res.data);
        console.log(res.data);
        
        // إذا كان الـ API يرجع اسم الفئة الرئيسية، نضعه هنا
        if (res.data.length > 0) {
          this.categoryName.set(res.data[0].category.name);
          // console.log(res.data[0].category.name);
          
        }
      }
    });
  }
}
