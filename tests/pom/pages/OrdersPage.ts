import { type Page, expect } from "@playwright/test";

export class OrdersPage {
    constructor(private page: Page) {
        this.page = page; 
    }

    async open() {
        await this.page.getByTestId('openOrders').click();
    }

    async assertHasOrders() {
        await expect(this.page.getByTestId('ordersList').getByRole('listitem').first()).toBeVisible();
    }
}