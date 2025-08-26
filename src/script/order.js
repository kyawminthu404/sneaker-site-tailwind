import { orders } from "../data/order.js";
import dayjs from "https://unpkg.com/dayjs@1.11.10/esm/index.js";
import { getProduct, products } from "../data/product.js";
import { addtoCart, cart } from "../data/cart.js";

console.log(orders);

let orderPage = '';

orders.forEach((order) => {
  orderPage += `
  <div class=" flex flex-col justify-center items-center gap-6 shadow-sm shadow-black p-4 my-6">
    <div class="flex flex-col justify-center md:items-center md:gap-10 gap-4 w-full md:w-full lg:w-[1024px] lg:gap-10">
      <div class="flex justify-center items-center lg:space-x-10 gap-14 lg:gap-20 mb-14">
        <p class="text-[12px] lg:text-[18px]">Orded Id: ${order.id}</p>
        <p class="text-[12px] lg:text-[18px] flex justify-center ditems-center">Order Placed: ${dayjs(order.orderTime).format('MMMM D')}</p>
        <p class="text-[12px] lg:text-[18px]">Total: $${(Math.round(order.totalCostCents) / 100).toFixed(2)}</p>
      </div>

      <div class="flex flex-col justify-center items-center gap-20 mb-6">
        ${renderOrderProducts(order)}
      </div>
    </div>
  </div>
  `;
});


function renderOrderProducts(order) {
  let orderedProducts = '';

  order.products.forEach((product) => {
    const productId = product.productId;

    const matchingProduct = getProduct(productId);

    orderedProducts += `
    <div class="flex flex-col justify-center gap-4  md:flex-row md:gap-10 lg:justify-between lg:gap-[5rem] lg:space-x-6">
      <img src="${matchingProduct.image}" alt="product1" class="w-[310px] md:w-[200px] lg:w-[350px]"/>
      <div class="flex flex-col gap-2 justify-center items-start lg:gap-6">
        <h1 class="text-2xl md:text-xl font-semibold lg:text-2xl">${matchingProduct.name}</h1>
        <p class="text-[18px] font-semibold lg:text-2xl">Quantity: ${product.quantity}</p>
         <p class="text-[18px] font-semibold lg:text-2xl">Arriving On: ${dayjs(product.estimatedDeliveryTime).format('MMMM D')}</p>
        <div class="flex justify-start items-center gap-3 mt-4">
          <button class="lg:w-44 lg:text-xl bg-green-500 px-3 py-2 text-white rounded-xl cursor-pointer ease-linear duration-200 hover:bg-green-300 flex justify-around gap-2 items-center js-buy-it-again" data-product-id="${product.productId}"><img src="image/buy-again.png" class="w-6 lg:w-8">Buy it again</button>
          <button class="lg:w-44 lg:text-xl bg-gray-500 px-3 py-2.5 text-white rounded-xl cursor-pointer ease-linear duration-200 hover:bg-gray-400"><a href="track.html?orderId=${order.id}&productId=${product.productId}">Track Package</a></button>
        </div>
      </div>
    </div>
  `;
  });

  return orderedProducts;
}

document.querySelector('.js-order-products').innerHTML = orderPage;

document.querySelectorAll('.js-buy-it-again')
  .forEach((button) => {
    button.addEventListener('click', () => {
      const productId = button.dataset.productId;
      addtoCart(productId);

      button.innerHTML = '<i class="fa-solid fa-plus w-6 lg:w-8"></i>Added';

      setTimeout(() => {
        button.innerHTML = `
          <img src="image/buy-again.png" class="w-6 lg:w-8">Buy it again
        `;
      }, 1000);
    })
  })