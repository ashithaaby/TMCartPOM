import { Page,Locator } from '@playwright/test'

export class LoginPage{
    page : Page;
    email : Locator;
    password : Locator;
    LoginButton : Locator;
    constructor(page : Page){
        this.page = page;
        this.email = page.locator("#txt-email");
        this.password = page.locator("#txt-password");
        this.LoginButton = page.getByRole('button', { name: 'Login' });
    };

    async gotoLoginPage(){
        await this.page.goto("https://ecom.gotechmasters.com/login")

    };
    async loginToPage(email: string,password: string){
        await this.email.fill(email);
        await this.password.fill(password);
        await this.LoginButton.click();

    };
};
