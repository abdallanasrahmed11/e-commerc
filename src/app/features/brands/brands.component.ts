import { Component, inject, OnInit, signal } from '@angular/core';
import { BrandsService } from './services/brands.service';
import { Brand } from './models/brand.interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-brands',
  imports: [RouterLink],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.css',
})
export class BrandsComponent implements OnInit{
  private readonly brandsService = inject(BrandsService);
  brands = signal<Brand[]>([]);
  ngOnInit(): void {
    this.getAllBrands();
  }

  getAllBrands():void{
    this.brandsService.getAllBrands().subscribe({
      next:(res)=>{
        console.log(res.data);
        this.brands.set( res.data);
      }
    })
  }
}
