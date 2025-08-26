class Cart {
  cartItems;
  #localStorageKey;

  constructor(localStorageKey) {
    this.#localStorageKey = localStorageKey;
    this.#loadfromStorage();
  }

  #loadfromStorage() {
    this.cartItems = JSON.parse(localStorage.getItem(this.#localStorageKey));
  
    if(!this.cartItems) {
      this.cartItems = [{
        productId: 'sneaker1',
        quantity: 2,
        deliveryOptionId: '1'
      }, {
        productId: 'sneaker2',
        quantity: 1,
        deliveryOptionId: '2'
      }];
    }
  };

  addtoStorage() {
    localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItems));
  };

  addtoCart(productId) {
    let matchingProduct;
  
    this.cartItems.forEach((cartItem) => {
      if(cartItem.productId === productId) {
        matchingProduct = cartItem;
      }
    });
    
    if(matchingProduct) {
      matchingProduct.quantity += 1;
    }else {
      this.cartItems.push({
        productId: productId,
        quantity: 1,
        deliveryOptionId: '1'
      });
    }
    this.addtoStorage();
  };

  removetoCart(productId) {
    let newCart = [];
  
    this.cartItems.forEach((cartItem) => {
      if(cartItem.productId !== productId) {
        newCart.push(cartItem);
      }
    });
  
    this.cartItems = newCart;
  
    this.addtoStorage();
  };

  updateDeliveryOption(productId, deliveryOptionId) {
    let matchingProduct;
  
    this.cartItems.forEach((cartItem) => {
      if(cartItem.productId === productId) {
        matchingProduct = cartItem;
      }
    });
  
    matchingProduct.deliveryOptionId = deliveryOptionId;
  
    this.addtoStorage();
  };

  updateQuantity(productId, newQuantity) {
    let matchingProduct;
  
    this.cartItems.forEach((cartItem) => {
      if(cartItem.productId === productId) {
        matchingProduct = cartItem;
      }
    });
  
    matchingProduct.quantity = newQuantity;
  
    this.addtoStorage();
  }
}

const cart = new Cart('cart-oop');
const businessCart= new Cart('cart-business');




console.log(cart);
console.log(businessCart)











