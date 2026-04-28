import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class WishlistService {
  private readonly httpClient = inject(HttpClient);
  wishlistIds = signal<string[]>([]);

  loadWishlist(): void {
    if (this.wishlistIds().length > 0) return; 
  
    this.getLoggedUserWishlist().subscribe({
      next: (res) => {
        const ids = res.data.map((item: any) => item._id);
        this.wishlistIds.set(ids);
      }
    });
  }

  AddProductToWishlist(id:string):Observable<any>{
    return this.httpClient.post(environment.baseUrl + `/api/v1/wishlist` , {
      "productId": id
  });
  }

  removeProductFromWishlist(id:string):Observable<any>{
    return this.httpClient.delete(environment.baseUrl + `/api/v1/wishlist/${id}`);
  }

  getLoggedUserWishlist():Observable<any>{
    return this.httpClient.get(environment.baseUrl + `/api/v1/wishlist`);
  }
}
