import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
    title: 'Badshah Veg Biryani — Muradnagar Ki Famous Veg Biryani',
    data: { description: 'Best veg biryani in Muradnagar. Authentic dum biryani and soya chaap at affordable prices starting ₹30. Order via WhatsApp.' }
  },
  {
    path: 'menu',
    loadComponent: () => import('./pages/menu/menu.component').then(m => m.MenuComponent),
    title: 'Menu — Badshah Veg Biryani',
    data: { description: 'Explore our delicious 100% vegetarian menu featuring authentic Dum Biryani, Soya Chaap, Paneer Tikka, and satisfying combo meals.' }
  },
  {
    path: 'cart',
    loadComponent: () => import('./pages/cart/cart.component').then(m => m.CartComponent),
    title: 'Your Cart — Badshah Veg Biryani',
    data: { description: 'Review your selected authentic vegetarian dishes and proceed to checkout securely.' }
  },
  {
    path: 'gallery',
    loadComponent: () => import('./pages/gallery/gallery.component').then(m => m.GalleryComponent),
    title: 'Gallery — Badshah Veg Biryani',
    data: { description: 'Browse our gallery to see our mouth-watering dishes, spotless kitchen, and happy customers at Badshah Veg Biryani.' }
  },
  {
    path: 'reviews',
    loadComponent: () => import('./pages/reviews/reviews.component').then(m => m.ReviewsComponent),
    title: 'Reviews — Badshah Veg Biryani',
    data: { description: 'Read what our happy customers are saying about Muradnagar\'s favorite vegetarian biryani.' }
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about.component').then(m => m.AboutComponent),
    title: 'About Us — Badshah Veg Biryani',
    data: { description: 'Learn about our 10-year journey of serving authentic, 100% pure vegetarian biryani to over 50,000 happy customers in Muradnagar.' }
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact.component').then(m => m.ContactComponent),
    title: 'Contact — Badshah Veg Biryani',
    data: { description: 'Get in touch with Badshah Veg Biryani. Call us, WhatsApp us, or visit our restaurant on Railway Road, Muradnagar.' }
  },
  {
    path: 'order-confirmation',
    loadComponent: () => import('./pages/order-confirmation/order-confirmation.component').then(m => m.OrderConfirmationComponent),
    title: 'Order Confirmed — Badshah Veg Biryani',
    data: { description: 'Your order has been confirmed successfully.' }
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  }
];
