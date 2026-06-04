import { Injectable } from '@angular/core';
import { MenuItem } from '../models/menu-item.model';

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  private menuItems: MenuItem[] = [
    {
      id: 1,
      name: 'Half Plate Biryani',
      description: 'Aromatic veg dum biryani cooked with fragrant basmati rice, fresh vegetables, and secret spices. Perfect for a quick meal.',
      price: 30,
      image: 'assets/images/biryani-half.webp',
      category: 'biryani',
      isVeg: true
    },
    {
      id: 2,
      name: 'Full Plate Biryani',
      description: 'Our signature veg dum biryani - a generous portion of layered basmati rice with seasonal vegetables, saffron, and aromatic spices. A complete feast.',
      price: 50,
      image: 'assets/images/biryani-full.webp',
      category: 'biryani',
      isVeg: true
    },
    {
      id: 3,
      name: 'Chaap',
      description: 'Juicy and tender soya chaap marinated in aromatic spices, grilled to perfection. The perfect companion to your biryani.',
      price: 20,
      image: 'assets/images/chaap.webp',
      category: 'sides',
      isVeg: true
    }
  ];

  getAllItems(): MenuItem[] {
    return [...this.menuItems];
  }

  getItemById(id: number): MenuItem | undefined {
    return this.menuItems.find(item => item.id === id);
  }

  getPopularItems(): MenuItem[] {
    return [...this.menuItems];
  }
}
