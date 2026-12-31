import test, { expect } from "@playwright/test";

// Покрити тестами форму авторизації, покрити як мінімум наступні сценарії:
// Успішна авторизації
// Авторизація без логіну
// Авторизація без паролю
// Не правильний логін/пароль
// Авторизація в іншого юзера(не standard)
// 5 тестів на внутрішні сторінки(Inventory, PDP, Cart, Checkout або будь-яка інша)


test.describe('Login', () => {

    test('Successful authentication', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();
        await expect(page.locator('.title', { hasText: 'Products' })).toBeVisible();
    })

    test('Successful authentication for visual user', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill('visual_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();
        await expect(page.locator('.title', { hasText: 'Products' })).toBeVisible();
    })

    test('Authentication without username', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();
        await expect(page.locator('.error-message-container')).toBeVisible();
        await expect(page.locator('#user-name.input_error.form_input.error')).toBeVisible();
    })

    test('Authentication without password', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill('standard_user');
        await page.locator('#login-button').click();
        await expect(page.locator('.error-message-container')).toBeVisible();
        await expect(page.locator('#password.input_error.form_input.error')).toBeVisible();
    })

    test('Authentication with wrong credentials', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('wrong_password');
        await page.locator('#login-button').click();
        await expect(page.locator('.error-message-container')).toBeVisible();
        await expect(page.locator('#user-name.input_error.form_input.error')).toBeVisible();
        await expect(page.locator('#password.input_error.form_input.error')).toBeVisible();
    })

    test('Locked out user authentication', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill('locked_out_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();
        await expect(page.locator('.error-message-container')).toBeVisible();
    })

    test('Performance glitch user authentication', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill('performance_glitch_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();
        await expect(page.locator('.title', { hasText: 'Products' })).toBeVisible({ timeout: 15_000 });
    })

    test('Error user authentication', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill('error_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();
        await expect(page.locator('.title', { hasText: 'Products' })).toBeVisible();
    })
})

test.describe('Checkout', () => {

    test('Add to cart', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();
        await expect(page.locator('.title', { hasText: 'Products' })).toBeVisible();
        await page.locator('.btn.btn_primary.btn_small.btn_inventory').first().click();
        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    })

    test('Remove from cart', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();
        await expect(page.locator('.title', { hasText: 'Products' })).toBeVisible();
        await page.locator('.btn.btn_primary.btn_small.btn_inventory').first().click();
        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
        await page.locator('.shopping_cart_link').click();
        await expect(page.locator('.title', { hasText: 'Your Cart' })).toBeVisible();
        await page.locator('.btn.btn_secondary.btn_small.cart_button').first().click();
        await expect(page.locator('.shopping_cart_badge')).not.toBeVisible();
    })

    test('Continue shopping from cart', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();
        await expect(page.locator('.title', { hasText: 'Products' })).toBeVisible();
        await page.locator('.btn.btn_primary.btn_small.btn_inventory').first().click();
        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
        await page.locator('.shopping_cart_link').click();
        await expect(page.locator('.title', { hasText: 'Your Cart' })).toBeVisible();
        await page.locator('.btn.btn_secondary.back.btn_medium').click();
        await expect(page.locator('.title', { hasText: 'Products' })).toBeVisible();
    })

    test('Continue checkout from cart', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();
        await expect(page.locator('.title', { hasText: 'Products' })).toBeVisible();
        await page.locator('.btn.btn_primary.btn_small.btn_inventory').first().click();
        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
        await page.locator('.shopping_cart_link').click();
        await expect(page.locator('.title', { hasText: 'Your Cart' })).toBeVisible();
        await page.locator('#checkout').click();
        await expect(page.locator('.title', { hasText: 'Checkout: Your Information' })).toBeVisible();
    })

    test('Continue checkout from cart. Filled information', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();
        await expect(page.locator('.title', { hasText: 'Products' })).toBeVisible();
        await page.locator('.btn.btn_primary.btn_small.btn_inventory').first().click();
        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
        await page.locator('.shopping_cart_link').click();
        await expect(page.locator('.title', { hasText: 'Your Cart' })).toBeVisible();
        await page.locator('#checkout').click();
        await expect(page.locator('.title', { hasText: 'Checkout: Your Information' })).toBeVisible();
        await page.locator('#first-name').fill('Test');
        await page.locator('#last-name').fill('Test');
        await page.locator('#postal-code').fill('12345');
        await page.locator('#continue').click();
        await expect(page.locator('.title', { hasText: 'Checkout: Overview' })).toBeVisible();
    })

    test('Finish checkout from cart + Buttons visibility check', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();
        await expect(page.locator('.title', { hasText: 'Products' })).toBeVisible();
        await page.locator('.btn.btn_primary.btn_small.btn_inventory').first().click();
        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
        await page.locator('.shopping_cart_link').click();
        await expect(page.locator('.title', { hasText: 'Your Cart' })).toBeVisible();
        await page.locator('#checkout').click();
        await expect(page.locator('.title', { hasText: 'Checkout: Your Information' })).toBeVisible();
        await page.locator('#first-name').fill('Test');
        await page.locator('#last-name').fill('Test');
        await page.locator('#postal-code').fill('12345');
        await page.locator('#continue').click();
        await expect(page.locator('.title', { hasText: 'Checkout: Overview' })).toBeVisible();
        await page.locator('#finish').click();
        await expect(page.locator('.title', { hasText: 'Checkout: Complete!' })).toBeVisible();
        await page.locator('.btn.btn_primary.btn_small').first().highlight();
        await page.locator('.btn.btn_primary.btn_small').last().highlight();
    })

})