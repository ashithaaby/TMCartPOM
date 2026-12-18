
import { Locator, Page, expect } from '@playwright/test';

export class WishlistPage {

    page: Page;
    AddcartIcon: Locator;
    wishlistIcon: Locator;
    producttocart: Locator;

    constructor(page: Page) {

        this.page = page;
        this.wishlistIcon = page.getByRole('link', { name: 'Wishlist 1' });
        this.producttocart = page.getByRole('link', { name: 'Cart 1' });
        this.AddcartIcon = page.locator('a.add-to-cart-button');
    }
    async gotoWishlist() {


        await this.wishlistIcon.click();
    }
    // Add wishlist product to cart
    async addToCart() {

        await this.AddcartIcon.click();
          
    }
    async gotoCartfromWishlist() {

        await this.producttocart.click();
          
    }
    
}
