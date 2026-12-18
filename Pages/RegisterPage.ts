
import { Page, Locator, expect } from '@playwright/test';

export class RegisterPage {
    page: Page;
    name: Locator;
    email: Locator;
    password: Locator;
    confirmpassword: Locator;
    radiobutton: Locator;
    checkbox: Locator;
    RegisterButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.name = page.locator('#txt-name');
        this.email = page.locator('#txt-email');
        this.password = page.locator('#txt-password');
        this.confirmpassword = page.locator('#txt-password-confirmation');

        // Radio button locator
        this.radiobutton = page.locator('label').filter({hasText: 'I am a customer' });

        this.checkbox = page.getByText('I agree to terms & Policy.', {
    exact: true
});
        this.RegisterButton = page.getByRole('button', { name: 'Register' });
    }

    async gotoRegisterPage() {
        await this.page.goto('https://ecom.gotechmasters.com/register');
    }

    async newRegister(name: string, email: string, password: string) {
        await this.name.fill(name);
        await this.email.fill(email);
        await this.password.fill(password);
        await this.confirmpassword.fill(password);
        
        await this.radiobutton.check();
       
        await this.checkbox.check();
        await this.RegisterButton.click();
    }
}
