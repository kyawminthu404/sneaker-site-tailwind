export let cart;

loadfromStorage();

export function loadfromStorage() {
  cart = JSON.parse(localStorage.getItem('cart'));

  if(!cart) {
    cart = [{
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 2,
      deliveryOptionId: '1'
    }, {
      productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
      quantity: 1,
      deliveryOptionId: '2'
    }];
  }
}

function addtoStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

export function addtoCart(productId, quantity) {
  let matchingProduct;

  cart.forEach((cartItem) => {
    if(cartItem.productId === productId) {
      matchingProduct = cartItem;
    }
  });
  
  if(matchingProduct) {
    matchingProduct.quantity += quantity;
  }else {
    cart.push({
      productId,
      quantity,
      deliveryOptionId: '1'
    });
  }
  addtoStorage();
};

export function removetoCart(productId) {
  let newCart = [];

  cart.forEach((cartItem) => {
    if(cartItem.productId !== productId) {
      newCart.push(cartItem);
    }
  });

  cart = newCart;

  addtoStorage();
};

export function updateDeliveryOption(productId, deliveryOptionId) {
  let matchingProduct;

  cart.forEach((cartItem) => {
    if(cartItem.productId === productId) {
      matchingProduct = cartItem;
    }
  });

  matchingProduct.deliveryOptionId = deliveryOptionId;

  addtoStorage();
};

export function updateQuantity(productId, newQuantity) {
  let matchingProduct;

  cart.forEach((cartItem) => {
    if(cartItem.productId === productId) {
      matchingProduct = cartItem;
    }
  });

  matchingProduct.quantity = newQuantity;

  addtoStorage();
}