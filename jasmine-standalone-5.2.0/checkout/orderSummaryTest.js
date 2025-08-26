import { cart, loadfromStorage } from "../../src/data/cart.js";
import { renderOrderSummary } from "../../src/script/checkout/orderSummary.js";

describe('tests suite: renderOrderSummary', () => {

  const productId1 = 'sneaker1';
  const productId2 = 'sneaker2';

  beforeEach(() => {
    spyOn(localStorage, 'setItem');

    document.querySelector('.js-test-container').innerHTML = `
      <div class="js-checkout-page"></div>
      <div class="js-cart-item"></div>
      <div class="js-checkout-cart-quantity"></div>
      <div class="js-checkout-footer-cart-quantity"></div>
      <div class="js-payment-summary"></div>
    `;

    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([{
        productId: productId1,
        quantity: 2,
        deliveryOptionId: '1'
      }, {
        productId: productId2,
        quantity: 1,
        deliveryOptionId: '2'
      }]);
    });
    loadfromStorage();

    renderOrderSummary();
  })
  it('display the carts', () => {
    expect(
      document.querySelectorAll('.js-cart-item-container').length
    ).toEqual(2);

    expect(
      document.querySelector(`.js-cart-quantity-${productId1}`).innerText
    ).toContain('quantity: 2');

    expect(
      document.querySelector(`.js-cart-quantity-${productId2}`).innerText
    ).toContain('quantity: 1');
  });

  it('remove to cart', () => {
    document.querySelector(`.js-delete-button-${productId1}`).click();

    expect(
      document.querySelectorAll('.js-cart-item-container').length
    ).toEqual(1);

    expect(
      document.querySelector(`.js-cart-${productId1}`)
    ).toEqual(null);

    expect(
      document.querySelector(`.js-cart-${productId2}`)
    ).not.toEqual(null);

    expect(cart.length).toEqual(1);

    expect(cart[0].productId).toEqual(productId2);
    
  });

  afterEach(() => {
    document.querySelector('.js-test-container').innerHTML = '';
  })
});