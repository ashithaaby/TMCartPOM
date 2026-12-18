
import { Locator, Page } from '@playwright/test';

export class ShopPage {

    page: Page;
    Selectitem1: Locator;
    Selectitem2: Locator;
    ShopMenu: Locator;

    constructor(page: Page) {

        this.page = page;

        this.ShopMenu = page.getByRole('link', {
            name: 'Shop',
            exact: true
        });

        this.Selectitem1 = page.getByRole('link', {
            name: 'Apple',
            exact: true
        });

        this.Selectitem2 = page.getByRole('link', {
            name: 'Onion',
            exact: true
        });
    }

    async gotoShopPage() {
        await this.ShopMenu.click();
    }

    async selectApple() {
        await this.Selectitem1.nth(2).click();
    }

    async selectOnion() {
        await this.Selectitem2.last().click();
    }
}
