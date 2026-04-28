import { Routes } from '@angular/router';
import { authGuard } from './core/auth/guard/auth-guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home.component').then(m => m.HomeComponent),
    title: 'Home Page'
  },
  {
    path: 'shop',
    loadComponent: () =>
      import('./features/shop/shop.component').then(m => m.ShopComponent),
    title: 'Shop Page'
  },
  {
    path: 'categories',
    loadComponent: () =>
      import('./features/categories/categories.component').then(m => m.CategoriesComponent),
    title: 'Categories Page'
  },
  {
    path: 'categories/:id',
    loadComponent: () =>
      import('./features/categories/categories.component').then(m => m.CategoriesComponent),
    title: 'Categories Page'
  },
  {
    path: 'brands',
    loadComponent: () =>
      import('./features/brands/brands.component').then(m => m.BrandsComponent),
    title: 'Brands Page'
  },
  {
    path: 'wishlist',
    loadComponent: () =>
      import('./features/wishlist/wishlist.component').then(m => m.WishlistComponent),
    title: 'Wishlist Page',
    canActivate:[authGuard]
  },
  {
    path: 'cart',
    loadComponent: () =>
      import('./features/cart/cart.component').then(m => m.CartComponent),
    title: 'Cart Page',
    canActivate:[authGuard]
  },
  {
    path: 'details/:id/:slug',
    loadComponent: () =>
      import('./features/details/details.component').then(m => m.DetailsComponent),
    title: 'Product Detail Page'
  },
  {
    path: 'brandDetails/:id',
    loadComponent: () =>
      import('./features/brand-detail/brand-detail.component').then(m => m.BrandDetailComponent),
    title: 'Product Detail Page'
  },
  {
    path: 'subcategories/:id/:slug', // حذفنا الـ slug لتبسيط الرابط، إلا لو كنت تحتاجه فعلياً لـ SEO
    loadComponent: () =>
      import('./features/subcategories/subcategories.component').then(
        (m) => m.SubcategoriesComponent // تأكد أن حرف S كبير
      ),
    title: 'Subcategories'
  },
  {
    path: 'checkout/:id',
    loadComponent: () =>
      import('./features/checkouts/checkouts.component').then(m => m.CheckoutsComponent),
    title: 'Checkout Page',
    canActivate:[authGuard]
  },
  {
    path: 'allorders',
    loadComponent: () =>
      import('./features/orders/orders.component').then(m => m.OrdersComponent),
    title: 'Orders Page',
    canActivate:[authGuard]
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/login/login.component').then(m => m.LoginComponent),
    title: 'Login Page'
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/register/register.component').then(m => m.RegisterComponent),
    title: 'Register Page'
  },
  {
    path: 'forget',
    loadComponent: () =>
      import('./features/forget/forget.component').then(m => m.ForgetComponent),
    title: 'Forget Password Page'
  },
  {
    path: '**',
    loadComponent: () =>
      import('./features/notfound/notfound.component').then(m => m.NotfoundComponent),
    title: 'Notfound Page'
  }
];