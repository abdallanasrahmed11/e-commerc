import { Component, inject, OnInit, signal, PLATFORM_ID } from '@angular/core';
import { CartService } from '../../core/services/cart.service';
import { Cart } from './models/cart.interface';
import { RouterLink } from "@angular/router";
import { isPlatformBrowser } from '@angular/common';


@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent implements OnInit{
  private readonly cartService = inject(CartService);
  private readonly pLATFORM_ID = inject(PLATFORM_ID);

  cartDetail = signal<Cart>({} as Cart);
  ngOnInit(): void {
   if(isPlatformBrowser(this.pLATFORM_ID)){
    this.getCartData();
   }
  }

  getCartData():void{
    this.cartService.getLoggedUserCart().subscribe({
      next:(res)=>{
        console.log(res.data);
        this.cartDetail.set(res.data);
      }
    })
  }

  removeItem(id:string):void{
    this.cartService.removeProductItem(id).subscribe({
      next:(res)=>{
        console.log(res);
        this.cartService.cartCount.set(res.numOfCartItems);
        this.cartDetail.set(res.data);
      }
    });
  }

  update(id:string , count:number):void{
    this.cartService.updateCartCount(id,count).subscribe({
      next:(res)=>{
        console.log(res);
        this.cartDetail.set(res.data);
      }
    })
  }

  clearItems():void{
    this.cartService.clearCart().subscribe({
      next:(res)=>{
        console.log(res);
        this.cartService.cartCount.set(res.numOfCartItems);
        this.cartDetail.set(res.data);
      }
    })
  }
}
