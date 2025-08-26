export let orders = JSON.parse(localStorage.getItem('sneakers')) || [];

export function addtoOrder(order) {
  orders.unshift(order);

  addtoStorage();
}

function addtoStorage() {
  localStorage.setItem('sneakers', JSON.stringify(orders));
} 

export function getrOrder(orderId) {
  let matchingOrder;

  orders.forEach((order) => {
    if(order.id === orderId) {
      matchingOrder = order;
    }
  });

  return matchingOrder;
}