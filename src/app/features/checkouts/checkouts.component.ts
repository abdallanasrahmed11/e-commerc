import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-checkouts',
  imports: [RouterLink , ReactiveFormsModule],
  templateUrl: './checkouts.component.html',
  styleUrl: './checkouts.component.css',
})
export class CheckoutsComponent implements OnInit{
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly cartService = inject(CartService);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);


  flag = signal<string>("cash");

  checkout : FormGroup = this.fb.group({
    shippingAddress : this.fb.group({
      details : ["" , [Validators.required , Validators.minLength(5)]],
      phone : ["" , [Validators.required , Validators.pattern(/^01[0125][0-9]{8}$/)]],
      city : ["" , [Validators.required]],


    })
  })

  cartId = signal<string>("");

  ngOnInit(): void {
   this.getCartId();
  }

  getCartId():void{
    this.activatedRoute.paramMap.subscribe((param)=>{
        console.log(param.get('id'));
          
      this.cartId.set(param.get('id')!);
    });
  }

  changeFlag(el:HTMLInputElement):void{
    this.flag.set(el.value);    
    
  }

  submitForm():void{
    if (this.checkout.valid) {
      // console.log(this.checkout.value);  
      if(this.flag() === 'cash'){
        this.cartService.createCashOrder(this.cartId(),this.checkout.value).subscribe({
          next:(res)=>{
            console.log(res);
            console.log(this.flag());
            
            if(res.status === 'success'){
              this.router.navigate(['/allorders']);
            }
          }
        })
      }
      else{
        this.cartService.createVisaOrder(this.cartId(),this.checkout.value).subscribe({
          next:(res)=>{
            console.log(res);
            console.log(this.flag());
            if(res.status === 'success'){
              window.open(res.session.url , '_self');
            }
          }
        })
      }
    }
    else{
      this.checkout.markAllAsTouched();
    }
   
    
  }
}
