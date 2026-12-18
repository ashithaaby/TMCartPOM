import { expect, Locator, Page } from '@playwright/test';

export class CheckoutPage {
    page: Page;
    Paymentmethod: Locator;
    checkoutbutton: Locator;
    continue: Locator;
    account : Locator;
    logout: Locator;

  constructor(page: Page) {
    this.page = page;
    this.Paymentmethod = page.getByText('Cash on delivery (COD)');
    this.checkoutbutton = page.getByRole('button', { name: 'Checkout', exact: true });
    this.continue = page.getByRole('link', { name: /Continue shopping/i });
    this.account = page.getByRole('link', { name: 'Account', exact: true });
    this.logout = page.getByRole('link', { name: 'Logout' });
  }

  async selectCashOnDelivery() {
    await this.Paymentmethod.click();
    await this.Paymentmethod.check();
   
  }

  async submitOrder(){
    await this.checkoutbutton.click();
    await this.continue.click();
    await this.account.click();
    await this.logout.click();
  }
}