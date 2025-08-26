class Products {
  id;
  image;
  name;
  rating;
  priceCents;

  constructor(productDetails) {
    this.id = productDetails.id;
    this.image = productDetails.image;
    this.name =  productDetails.name;
    this.rating = productDetails.rating;
    this.priceCents = productDetails.priceCents;
  }
  extraInfoHTML() {
    return '';
  }

  getStar() {
    return `${this.rating.stars * 10}`;
  }

  getPrice() {
    return `${(Math.round(this.priceCents) / 100).toFixed(2)}`;
  }
}

export class Size extends Products{ //inheritance
  overSize;

  constructor(productDetails) {
    super(productDetails);
    this.overSize = productDetails.overSize;
  }

  extraInfoHTML() {
    return `<p>${this.overSize}</p>`
  }
}


export const products  = [{
  id: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
  image: 'image/product1.jpg',
  name: 'Air Jordan 1(Lost and Found)',
  rating: {
    stars: 4.5,
    count: 20
  },
  priceCents: 1090
}, {
  id: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
  image: 'image/product2.jpg',
  name: 'Air Jordan Spider Verse',
  rating: {
    stars: 4,
    count: 40
  },
  priceCents: 2095
}, {
  id: '83d4ca15-0f35-48f5-b7a3-1ea210004f2e',
  image: 'image/product3.jpg',
  name: 'Air Jordan 4(Black)',
  rating: {
    stars: 4.5,
    count: 55
  },
  priceCents: 799
}, {
  id: '54e0eccd-8f36-462b-b68a-8182611d9add',
  image: 'image/product4.jpg',
  name: 'Air Jordan 4(Gray Kaw)',
  rating: {
    stars: 5,
    count: 12
  },
  priceCents: 1899,
  overSize: 50
}, {
  id: '3ebe75dc-64d2-4137-8860-1f5a963e534b',
  image: 'image/product5.jpg',
  name: 'Air Jordan 1(All White)',
  rating: {
    stars: 3,
    count: 127
  },
  priceCents: 2067
}, {
  id: '8c9c52b5-5a19-4bcb-a5d1-158a74287c53',
  image: 'image/product6.jpg',
  name: 'All Stars Converse',
  rating: {
    stars: 4.5,
    count: 120
  },
  priceCents: 3499
}, {
  id: 'dd82ca78-a18b-4e2a-9250-31e67412f98d',
  image: 'image/product7.jpg',
  name: 'Air Jordan 1 X Travis Scrott',
  rating: {
    stars: 4.5,
    count: 56
  },
  priceCents: 2400
}, {
  id: '77919bbe-0e56-475b-adde-4f24dfed3a04',
  image: 'image/product8.jpg',
  name: 'Air Jordan 1(UNC)',
  rating: {
    stars: 5,
    count: 35
  },
  priceCents: 3599
}, {
  id: '3fdfe8d6-9a15-4979-b459-585b0d0545b9',
  image: 'image/product9.jpg',
  name: 'Air Jordan Retro High(Blue)',
  rating: {
    stars: 4.5,
    count: 78
  },
  priceCents: 2899
}, {
  id: '58b4fc92-e98c-42aa-8c55-b6b79996769a',
  image: 'image/product10.jpg',
  name: 'Nike SB Dunk(Mummy)',
  rating: {
    stars: 4.5,
    count: 89
  },
  priceCents: 3390
}, {
  id: '5968897c-4d27-4872-89f6-5bcb052746d7',
  image: 'image/product11.jpg',
  name: 'Nike SB Dunk(GD)',
  rating: {
    stars: 4.5,
    count: 10
  },
  priceCents: 2070
}, {
  id: 'aad29d11-ea98-41ee-9285-b916638cac4a',
  image: 'image/product12.jpg',
  name: 'Nike SB Dunk(Paris)',
  rating: {
    stars: 4.5,
    count: 4
  },
  priceCents: 1560
}, {
  id: '04701903-bc79-49c6-bc11-1af7e3651358',
  image: 'image/product13.jpg',
  name: 'Nike SB Dunk(High Full)',
  rating: {
    stars: 5,
    count: 33
  },
  priceCents: 2499
}, {
  id: '901eb2ca-386d-432e-82f0-6fb1ee7bf969',
  image: 'image/product14.jpg',
  name: 'Nike SB Dunk(High OG)',
  rating: {
    stars: 4.5,
    count: 48
  },
  priceCents: 4599
}, {
  id: '82bb68d7-ebc9-476a-989c-c78a40ee5cd9',
  image: 'image/product15.jpg',
  name: 'Nike SB Dunk(High Camo)',
  rating: {
    stars: 5,
    count: 32
  },
  priceCents: 1699
}, {
  id: 'c2a82c5e-aff4-435f-9975-517cfaba2ece',
  image: 'image/product16.jpg',
  name: 'Nike Dunk Low(Retro)',
  rating: {
    stars: 3.5,
    count: 134
  },
  priceCents: 3074
}, {
  id: '6b07d4e7-f540-454e-8a1e-363f25dbae7d',
  image: 'image/product17.jpg',
  name: 'Nike Air Max(270)',
  rating: {
    stars: 4,
    count: 250
  },
  priceCents: 2374
}, {
  id: 'a82c6bac-3067-4e68-a5ba-d827ac0be010',
  image: 'image/product18.jpg',
  name: 'Nike Air Max(90)',
  rating: {
    stars: 4,
    count: 80
  },
  priceCents: 2200
}, {
  id: 'e4f64a65-1377-42bc-89a5-e572d19252e2',
  image: 'image/product19.jpg',
  name: 'Nike v2k Run',
  rating: {
    stars: 3,
    count: 156
  },
  priceCents: 1799
}, {
  id: 'b0f17cc5-8b40-4ca5-9142-b61fe3d98c85',
  image: 'image/product20.jpg',
  name: 'Nike Air Max(97)',
  rating: {
    stars: 4.5,
    count: 75
  },
  priceCents: 1374
}, {
  id: 'a93a101d-79ef-4cf3-a6cf-6dbe532a1b4a',
  image: 'image/product21.jpg',
  name: 'Nike Air Max(Plus)',
  rating: {
    stars: 4.5,
    count: 75
  },
  priceCents: 1250
}, {
  id: '4f4fbcc2-4e72-45cc-935c-9e13d79cc57f',
  image: 'image/product22.jpg',
  name: 'Air Jordan 6 High',
  rating: {
    stars: 3,
    count: 56
  },
  priceCents: 2640
}, {
  id: '8b5a2ee1-6055-422a-a666-b34ba28b76d4',
  image: 'image/product23.jpg',
  name: 'Air Force 1(All Black)',
  rating: {
    stars: 4,
    count: 34
  },
  priceCents: 1599
}, {
  id: 'b86ddc8b-3501-4b17-9889-a3bad6fb585f',
  image: 'image/product24.jpg',
  name: 'Air Jordan 1(Voodoo)',
  rating: {
    stars: 5,
    count: 98
  },
  priceCents: 8300
}, {
  id: '19c6a64a-5463-4d45-9af8-e41140a4100c',
  image: 'image/product25.jpg',
  name: 'NB(530)',
  rating: {
    stars: 4.5,
    count: 43
  },
  priceCents: 2399
}, {
  id: 'd2785924-743d-49b3-8f03-ec258e640503',
  image: 'image/product26.jpg',
  name: 'Adidas Yeezy(Foam RNR)',
  rating: {
    stars: 4.5,
    count: 68
  },
  priceCents: 1250
}, {
  id: 'ee1f7c56-f977-40a4-9642-12ba5072e2b0',
  image: 'image/product27.jpg',
  name: 'Adidas Yeezy(Slide)',
  rating: {
    stars: 3.5,
    count: 239
  },
  priceCents: 2290
}, {
  id: '1c079479-8586-494f-ab53-219325432536',
  image: 'image/product28.jpg',
  name: 'Adidas Samba(Black)',
  rating: {
    stars: 4.5,
    count: 89
  },
  priceCents: 3890
}, {
  id: '4df68c27-fd59-4a6a-bbd1-e754ddb6d53c',
  image: 'image/product29.jpg',
  name: 'Adidas Samba(White)',
  rating: {
    stars: 4.5,
    count: 78
  },
  priceCents: 1690
}, {
  id: '4e37dd03-3b23-4bc6-9ff8-44e112a92c64',
  image: 'image/product30.jpg',
  name: 'Adidas Superstar',
  rating: {
    stars: 3.5,
    count: 90
  },
  priceCents: 6797
}].map((productDetails) => {
  return new Products(productDetails);
});



export function getProduct(productId) {
  let matchingItem;

  products.forEach((product) => {
    if(product.id === productId) {
      matchingItem = product;
    }
  });

  return matchingItem;
}