import {test} from '../../fixtures/app.fixture'
import {testAdress, testUsers} from '../data/testData'
import {CleanupApi} from '../api/cleanupApi'

  
test.describe('Orders', () => {
  test.describe.configure({mode: 'serial'}); 
  test.afterEach(async ({ request }) => {
    const cleanupApi = new CleanupApi(request);
    await cleanupApi.deleteOrdersByEmail(testUsers.existing.email);
  });

  test('Make order with login in checkout', async ({ homePage, checkoutPage, ordersPage}) => {
  await homePage.open();
  await homePage.addFirstCatToCart();
  await homePage.gotoCheckoutFromCart();
  await checkoutPage.sigiInInChckout(testUsers.existing.email, testUsers.existing.password);
  await checkoutPage.fillAdress(testAdress.existing);
  await checkoutPage.submit();
  await ordersPage.open();
  await ordersPage.assertHasOrders();
});

test('Make order after login', async ({ homePage, checkoutPage, ordersPage, authPage }) => {
  await homePage.open();
  await authPage.signIn(testUsers.existing.email, testUsers.existing.password);
  await homePage.addFirstCatToCart();
  await homePage.gotoCheckoutFromCart();
  await checkoutPage.clickMakeOrderButton();
  await checkoutPage.fillAdress(testAdress.existing);
  await checkoutPage.submit();
  await ordersPage.open();
  await ordersPage.assertHasOrders();
});
});