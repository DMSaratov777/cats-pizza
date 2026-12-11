import { expect, type Page } from "@playwright/test";

export class CheckoutPage {
    constructor(private page: Page) {
        this.page = page; 
    }

    async sigiInInChckout(email: string, password: string) {
        await this.page.getByTestId('makeOrderButton').click();
        await this.page.getByLabel('Email').fill(email);
        await this.page.getByLabel('Пароль').fill(password);
        this.page.getByTestId('signInOrSignUpButton').click(); 
    }

    async clickMakeOrderButton() {
        await this.page.getByTestId('makeOrderButton').click();
    }

    async fillAdress(adress: {sity: string, street: string, house: string, apartment: string, comment: string}){
        await this.page.getByLabel('Город').fill(adress.sity);
        await this.page.getByLabel('Улица').fill(adress.street);
        await this.page.getByLabel('Дом').fill(adress.house); 
        await this.page.getByLabel('Квартира').fill(adress.apartment);
        await this.page.getByLabel('Комментарий курьеру:').fill(adress.comment);
    }

    async submit(){
        await this.page.getByTestId('approveOrder').click();
        await expect(this.page.getByTestId('modalTitle')).toHaveText('Заказ оформлен');
        await this.page.getByTestId('closeButton').click();
    }

}