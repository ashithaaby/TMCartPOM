import { test, expect } from '@playwright/test';
import { POManager } from '../Pages/POManager';
test('Test 1: Register a User ', async ({ page }) => {

    const manager = new POManager(page);

// Register
    await manager.getRegisterPage().gotoRegisterPage();

    await manager.getRegisterPage().newRegister(
        'Ashitha Sebastian',
        'ashithamalliyil1225@gmail.com',
        'Malliyil1225'
    );
})