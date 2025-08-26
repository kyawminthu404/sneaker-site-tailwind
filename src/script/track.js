import { getrOrder } from "../data/order.js";
import { getProduct } from "../data/product.js";
import dayjs from "https://unpkg.com/dayjs@1.11.10/esm/index.js";

const url = new URL(window.location.href);
const orderId = url.searchParams.get('orderId');
const trackProductId = url.searchParams.get('productId');

const trackOrder = getrOrder(orderId);

const products = trackOrder.products;

let trackProduct;

products.forEach((product) => {
  if(product.productId === trackProductId) {
    trackProduct = product;
  }
});

const productId = trackProduct.productId;

const matchingProduct = getProduct(productId);

const today = dayjs();
const orderTime = dayjs(trackOrder.orderTime);
const deliveryTime = dayjs(trackProduct.estimatedDeliveryTime);
const percentProgress = ((today - orderTime) / (deliveryTime - orderTime)) * 100;

const trackPage = `
  <div class="flex flex-col gap-4 p-6 w-[700px]">
    <div class="flex flex-col gap-4 items-start justify-start mb-10">
      <h1 class="text-3xl md:text-4xl lg:text-5xl font-semibold"> Arriving On: ${dayjs(trackProduct.estimatedDeliveryTime).format('MMMM D')}</h1>
      <p class="font-semibold md:text-xl"> Id: ${matchingProduct.id}</p>
    </div>

    <div class="flex flex-col gap-10 mb-10">
      <img src="${matchingProduct.image}" alt="product1" class="w-[400px] md:w-[500px] lg:w-[400px]">

      <div class="flex justify-between md:justify-start  items-center gap-6">
        <h1 class="text-xl font-sans">${matchingProduct.name}</h1>
        <p class="text-xl font-sans md:pl-[6rem] lg:pl-[2rem]"> Quantity: ${trackProduct.quantity}</p>
      </div>
    </div>

    <div class="flex justify-between items-center gap-2">
      <div class="${percentProgress < 50 ? 'current-status' : ''}">
        Preparing
      </div>
      <div class="${(percentProgress >= 50 && percentProgress < 100) ? 'current-status' : ''}">
        Shipped
      </div>
      <div class="${percentProgress >= 100 ? 'current-status' : ''}">
        Delivered
      </div>
    </div>

    <div class="w-full h-[25px] border border-solid border-black-more rounded-xl">
      <div class="bg-green-500 h-full w-[50%] rounded-xl"  style="width: ${percentProgress}%;"></div>
    </div>
  </div>
`;

console.log(trackPage);

document.querySelector('.js-track-product').innerHTML = trackPage;