import { Component, computed, inject, PLATFORM_ID } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { FlowbiteService } from '../../core/services/flowbite.service';
import { initFlowbite } from 'flowbite';
import { AuthService } from '../../core/auth/services/auth.service';
import { isPlatformBrowser } from '@angular/common';
import { CartService } from '../../core/services/cart.service';
import { WishlistService } from '../../features/wishlist/services/wishlist.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  private readonly authService = inject(AuthService);
  private readonly cartService = inject(CartService);
  private readonly wishlistService = inject(WishlistService);

  private readonly pLATFORM_ID = inject(PLATFORM_ID);
  logged = computed(() => this.authService.islogged());
  cartCount = computed(() => this.cartService.cartCount());


  constructor(private flowbiteService: FlowbiteService) {}

  ngOnInit(): void {
   if(isPlatformBrowser(this.pLATFORM_ID)){
    this.getCartCount();
    if(localStorage.getItem('freshToken')){
      this.authService.islogged.set(true);
      this.wishlistService.loadWishlist();
    }
   }
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
  }

  logOut():void{
    this.authService.signOut();
  }

  getCartCount():void{
    this.cartService.getLoggedUserCart().subscribe({
      next:(res)=> {
        console.log(res.numOfCartItems);
        this.cartService.cartCount.set(res.numOfCartItems);
      }
    })
  }
}
