import { type Page } from "@playwright/test";

export class HomePage {
    constructor(private page: Page) {
        this.page = page; 
    }

    async open() {
        await this.page.goto('/')
    }

    async addFirstCatToCart() {
        await this.page.getByTestId('catCard1').getByTestId('addToCartButton').click();
        await this.page.getByTestId('catModaladdToCartButton').click();
    }

    async gotoCheckoutFromCart() {
        await this.page.getByTestId('openCartButton').click();
        await this.page.getByTestId('goToCardPageButton').click();
    }

}