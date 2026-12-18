
import { Page } from '@playwright/test';

import { RegisterPage } from './RegisterPage';
import { LoginPage } from './LoginPage';
import { ShopPage } from './ShopPage';
import { ProductDetailsPage } from './ProductDetailsPage';
import { CartPage } from './CartPage';
import { WishlistPage } from './WishlistPage';
import { CheckoutPage } from './CheckoutPage';

export class POManager {

    page: Page;

    registerPage: RegisterPage;
    loginPage: LoginPage;
    shopPage: ShopPage;
    productDetailsPage: ProductDetailsPage;
    cartPage: CartPage;
    wishlistPage: WishlistPage;
    checkoutPage: CheckoutPage;

    constructor(page: Page) {

        this.page = page;

        this.registerPage = new RegisterPage(page);
        this.loginPage = new LoginPage(page);
        this.shopPage = new ShopPage(page);
        this.productDetailsPage = new ProductDetailsPage(page);
        this.cartPage = new CartPage(page);
        this.wishlistPage = new WishlistPage(page);
        this.checkoutPage = new CheckoutPage(page);
    }

    getRegisterPage(): RegisterPage {
        return this.registerPage;
    }

    getLoginPage(): LoginPage {
        return this.loginPage;
    }

    getShopPage(): ShopPage {
        return this.shopPage;
    }

    getProductDetailsPage(): ProductDetailsPage {
        return this.productDetailsPage;
    }

    getCartPage(): CartPage {
        return this.cartPage;
    }

    getWishlistPage(): WishlistPage {
        return this.wishlistPage;
    }

    getCheckoutPage(): CheckoutPage {
        return this.checkoutPage;
    }
}
