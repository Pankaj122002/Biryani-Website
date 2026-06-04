import { Injectable } from '@angular/core';

export interface Review {
  id: number;
  name: string;
  rating: number;
  text: string;
  date: string;
}

@Injectable({
  providedIn: 'root'
})
export class ReviewService {

  private reviews: Review[] = [
    {
      id: 1,
      name: 'Rahul Sharma',
      rating: 5,
      text: 'Best veg biryani in Muradnagar! The flavors are incredible and the portion size is very generous. Full plate at just ₹50 is unbeatable value.',
      date: '28-May-2026'
    },
    {
      id: 2,
      name: 'Priya Gupta',
      rating: 5,
      text: 'Badshah Veg Biryani is our family\'s go-to spot. The dum biryani has such authentic taste, and the soya chaap is absolutely delicious. Highly recommended!',
      date: '25-May-2026'
    },
    {
      id: 3,
      name: 'Amit Verma',
      rating: 4,
      text: 'I travel from Ghaziabad just for their biryani. The spice level is perfect and rice is cooked to perfection. Half plate for ₹30 is a steal!',
      date: '22-May-2026'
    },
    {
      id: 4,
      name: 'Sneha Agarwal',
      rating: 5,
      text: 'The chaap here is out of this world! Perfectly marinated and grilled. Combined with their famous biryani, it makes the perfect meal. Love this place!',
      date: '18-May-2026'
    },
    {
      id: 5,
      name: 'Vikash Kumar',
      rating: 4,
      text: 'Muradnagar\'s hidden gem! Every time I visit Railway Road, I make sure to stop at Badshah Veg Biryani. The aroma itself is irresistible.',
      date: '15-May-2026'
    },
    {
      id: 6,
      name: 'Anjali Singh',
      rating: 5,
      text: 'Pure vegetarian and so tasty! The biryani has layers of flavor — saffron, whole spices, and perfectly cooked vegetables. My kids absolutely love it.',
      date: '10-May-2026'
    },
    {
      id: 7,
      name: 'Rohit Yadav',
      rating: 4,
      text: 'Affordable and delicious — that\'s Badshah Veg Biryani in two words. The full plate biryani with chaap combo is my favorite. Great service too!',
      date: '05-May-2026'
    },
    {
      id: 8,
      name: 'Meena Devi',
      rating: 5,
      text: 'I\'ve been coming here since they opened. The consistency in taste is amazing. Best veg biryani on Railway Road, Muradnagar. Prices are very pocket-friendly!',
      date: '01-May-2026'
    }
  ];

  /**
   * Get all reviews.
   */
  getAllReviews(): Review[] {
    return [...this.reviews];
  }

  /**
   * Get the top 3 featured reviews.
   */
  getFeaturedReviews(): Review[] {
    return this.reviews.slice(0, 3);
  }
}
