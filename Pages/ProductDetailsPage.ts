
import { Locator, Page, expect } from '@playwright/test';

export class ProductDetailsPage {

    page: Page;
    quantityInput: Locator;
    addCart: Locator;
    cartIcon: Locator;
    wishlist: Locator;

    constructor(page: Page) {

        this.page = page;

        this.quantityInput = page.getByRole('spinbutton');

        this.addCart = page.getByRole('button', { name: 'Add to cart' });
        this.cartIcon = page.getByRole('link', { name: 'Cart 5' });
        this.wishlist = page.getByRole('link', { name: 'Add To Wishlist' })
    }

    // Set product quantity
    async setQuantity(quantity: number) {

        //await expect(this.quantityInput).toBeVisible();

        await this.quantityInput.fill(quantity.toString());
    }

    // Add product to Cart
    async addToCart() {

        await this.addCart.click();
    }

    async gotoCartfromProductdetails() {

        await this.cartIcon.click();
    }

    // Add product to Wishlist
    async addToWishlist() {

        await this.wishlist.click();
    }
}
