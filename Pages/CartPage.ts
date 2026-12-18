
import { Locator, Page, expect } from '@playwright/test';

export class CartPage {

    page: Page;
    DeleteItem: Locator;
    checkout: Locator;

    constructor(page: Page) {

        this.page = page;

        this.DeleteItem = page.getByRole('link')
            .filter({ hasText: /^$/ })
            .nth(3);

        this.checkout = page.getByRole('button', { name: 'Proceed To Checkout ' });
    }

    async DeleteItemFromCart() {
        await this.DeleteItem.click();
    }

    async gotoCheckoutfromCart() {

        //await expect(this.checkout).toBeVisible();

        //await expect(this.checkout).toBeEnabled();

        await this.checkout.click();
    }
}
