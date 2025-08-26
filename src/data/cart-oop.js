function Cart(localStorageKey) {
  const cart = {
    cartItems : undefined,
  
    loadfromStorage() {
      this.cartItems = JSON.parse(localStorage.getItem(localStorageKey));
    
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
    },
  
    addtoStorage() {
      localStorage.setItem(localStorageKey, JSON.stringify(this.cartItems));
    },
  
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
    },
  
    removetoCart(productId) {
      let newCart = [];
    
      this.cartItems.forEach((cartItem) => {
        if(cartItem.productId !== productId) {
          newCart.push(cartItem);
        }
      });
    
      this.cartItems = newCart;
    
      this.addtoStorage();
    },
  
    updateDeliveryOption(productId, deliveryOptionId) {
      let matchingProduct;
    
      this.cartItems.forEach((cartItem) => {
        if(cartItem.productId === productId) {
          matchingProduct = cartItem;
        }
      });
    
      matchingProduct.deliveryOptionId = deliveryOptionId;
    
      this.addtoStorage();
    },
  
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
  return cart;
}


const cart = Cart('cart-oop');
const businessCart= Cart('cart-business');


cart.loadfromStorage();
businessCart.loadfromStorage();

console.log(cart);
console.log(businessCart)











