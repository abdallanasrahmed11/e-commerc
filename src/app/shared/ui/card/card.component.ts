import { Component, computed, inject, input, signal } from '@angular/core';
import { Product } from '../../../core/models/product.interface';
import { RouterLink } from "@angular/router";
import { CartService } from '../../../core/services/cart.service';
import { ToastrService } from 'ngx-toastr';
import { WishlistService } from '../../../features/wishlist/services/wishlist.service';

@Component({
  selector: 'app-card',
  imports: [RouterLink],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
})
export class CardComponent {
  product = input.required<Product>();
  private readonly cartService = inject(CartService);
  private readonly toastrService = inject(ToastrService);
  private readonly wishlistService = inject(WishlistService);
  isWishlisted = computed(() =>
    this.wishlistService.wishlistIds().includes(this.product().id)
  );


  toggleWishlist(id: string): void {
    if (!localStorage.getItem('freshToken')) {
      this.toastrService.warning("Login First", "FreshCart", { progressBar: true, closeButton: true });
      return;
    }
  
    if (this.isWishlisted()) {
      this.removeFromWishlist(id);
    } else {
      this.addToWishlist(id);
    }
  }

  addToWishlist(id: string): void {
    this.wishlistService.AddProductToWishlist(id).subscribe({
      next: (res) => {
        // this.isWishlisted.set(true); // 
        this.wishlistService.wishlistIds.set(res.data);
        this.toastrService.success(res.message, "FreshCart", { progressBar: true, closeButton: true });
      }
    });
  }

  removeFromWishlist(id: string): void {
    this.wishlistService.removeProductFromWishlist(id).subscribe({
      next: (res) => {
        // this.isWishlisted.set(false); // 
        this.wishlistService.wishlistIds.set(res.data);
        this.toastrService.success(res.message, "FreshCart", { progressBar: true, closeButton: true });
      }
    });
  }

  // addToWishlist(id:string):void{
  //   if(localStorage.getItem('freshToken')){
  //     this.wishlistService.AddProductToWishlist(id).subscribe({
  //       next:(res)=> {
  //         console.log(res);
  //         this.toastrService.success(res.message , "FreshCart" , {progressBar:true , closeButton:true});
  //       }
  //     })
  //   }
  // }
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
}
