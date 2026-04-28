import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { WishlistService } from './services/wishlist.service';
import { isPlatformBrowser } from '@angular/common';
import { Product } from '../../core/models/product.interface';
import { CartService } from '../../core/services/cart.service';
import { ToastrService } from 'ngx-toastr';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-wishlist',
  imports: [RouterLink],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.css',
})
export class WishlistComponent implements OnInit{
  private readonly wishlistService = inject(WishlistService);
  private readonly cartService = inject(CartService);
  private readonly pLATFORM_ID = inject(PLATFORM_ID);
  private readonly toastrService = inject(ToastrService);
  wishlistItems = signal<Product[]>([]);

  ngOnInit(): void {
    if(isPlatformBrowser(this.pLATFORM_ID)){
    this.getWishlistData();
    }
  }

  getWishlistData():void{
    this.wishlistService.getLoggedUserWishlist().subscribe({
      next:(res)=>{
        console.log(res.data);
        this.wishlistItems.set(res.data);
      }
    })
  }

  addToCart(id:string):void{
    if(localStorage.getItem('freshToken')){
      this.cartService.addProductToCart(id).subscribe({
        next:(res)=>{
          console.log(res);
          this.cartService.cartCount.set(res.numOfCartItems);
          this.toastrService.success(res.message , "FreshCart" , {progressBar:true , closeButton:true});
        }
      })
    }
    else{
      this.toastrService.warning("Login First" , "FreshCart" , {progressBar:true , closeButton:true});
    }
  }

  removeItem(id:string):void{
    this.wishlistService.removeProductFromWishlist(id).subscribe({
      next:(res)=>{
        console.log(res);        
        // this.wishlistItems.set(res.data);
        this.getWishlistData();
        this.toastrService.success(res.message , "FreshCart" , {progressBar:true , closeButton:true});
      }
    });
  }
}
