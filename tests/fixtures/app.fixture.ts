import { test as base } from '@playwright/test';
import {HomePage} from '../pom/pages/HomePage';
import {CheckoutPage} from '../pom/pages/CheckoutPage';
import {OrdersPage} from '../pom/pages/OrdersPage';
import {AuthModal} from '../pom/pages/AuthModal';


// Объявляем типы ваших фикстур.
type MyFixtures = {
  homePage: HomePage;
  checkoutPage: CheckoutPage;
  ordersPage: OrdersPage;
  authPage: AuthModal;
};

// Расширяем базовый тест, предоставляя "todoPage" и "settingsPage".
// Этот новый "test" может быть использован в нескольких тестовых файлах, и каждый из них получит фикстуры.
export const test = base.extend<MyFixtures>({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },

  checkoutPage: async ({ page }, use) => {
    const checkoutPage = new CheckoutPage(page);
    await use(checkoutPage);
  },

  ordersPage: async ({ page }, use) => {
    const ordersPage = new OrdersPage(page);
    await use(ordersPage);
  },

   authPage: async ({ page }, use) => {
    const authPage = new AuthModal(page);
    await use(authPage);
  }
});
export { expect } from '@playwright/test';