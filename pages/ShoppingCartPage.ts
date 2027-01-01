import { Page, Locator } from '@playwright/test';
import { CheckoutPage } from './CheckoutPage'; // Import CheckoutPage if needed

export class ShoppingCartPage {
    private readonly page: Page;
    
    // Locators using CSS selectors
    private readonly lblTotalPrice: Locator;
    private readonly btnCheckout: Locator;
    private readonly cartRows: Locator;

    constructor(page: Page) {
        this.page = page;
        
        // Initialize locators with CSS selectors
        this.lblTotalPrice = page.locator("//*[@id='content']/div[2]/div/table//strong[text()='Total:']//following::td");
        this.btnCheckout = page.locator("a[class='btn btn-primary']");
        this.cartRows = page.locator("#content form table tbody tr");
    }

    /**
     * Get the total price from the shopping cart
     * @returns Promise<string | null> - The total price text
     */
    async getTotalPrice(): Promise<string | null> {
        try {
            return await this.lblTotalPrice.textContent();
        } catch (error) {
            console.log(`Unable to retrieve total price: ${error}`);
            return null;
        }
    }

    /**
     * Get the line-item total for a product in the cart
     */
    async getProductTotal(productName: string): Promise<string | null> {
        const productRow = this.cartRows.filter({ hasText: productName });
        await productRow.first().waitFor({ state: 'visible' });
        return await productRow.first().locator('td').nth(5).textContent();
    }

    /**
     * Click on the Checkout button
     * @returns Promise<CheckoutPage> - CheckoutPage instance
     */
    async clickOnCheckout(): Promise<CheckoutPage> {
        await this.btnCheckout.click();
        return new CheckoutPage(this.page);
    }

    /**
     * Verify if shopping cart page is loaded
     * @returns Promise<boolean> - true if page is loaded
     */
    async isPageLoaded(): Promise<boolean> {
        try {
            return await this.btnCheckout.isVisible();
        } catch (error) {
            return false;
        }
    }
}