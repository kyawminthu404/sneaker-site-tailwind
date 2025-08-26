import { addtoCart, cart, loadfromStorage } from "../../src/data/cart.js";

describe('tests suite: addtoCart', () => {
  it('adds an existing product to the cart', () => {
    spyOn(localStorage, 'setItem');

    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([{
        productId: 'sneaker1',
        quantity: 1,
        deliveryOptionId: '1'
      }]);
    });
    loadfromStorage();

    addtoCart('sneaker1');
    expect(cart.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart[0].productId).toEqual('sneaker1');
    expect(cart[0].quantity).toEqual(2);
  });

  it('adds a new product to the cart', () => {

    spyOn(localStorage, 'setItem');

    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([]);
    });
    loadfromStorage();

    addtoCart('sneaker1');
    expect(cart.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart[0].productId).toEqual('sneaker1');
    expect(cart[0].quantity).toEqual(1);
  })
})