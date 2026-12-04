const colors = {
  black: ['Black', '#202023'],
  silver: ['Silver', '#aaa4a3'],
  white: ['White', '#f2efeb'],
  red: ['Red', '#9c2337'],
  blue: ['Slate blue', '#4d708a'],
  mint: ['Sage', '#88ad9e'],
  lavender: ['Lavender', '#bc93c9'],
};

const catalog = [
  ['K-Duo® Hot & Iced Single Serve & Carafe Coffee Maker', 49.99, 109.99, 219.99, '4.5', 1634, ['silver', 'black']],
  ['K-Supreme Plus® Special Edition Single Serve Coffee Maker', 39.99, 89.99, 219.99, '4.7', 170, ['silver']],
  ['K-Iced Plus® Single Serve Coffee Maker', 29.99, 59.99, 149.99, '4.5', 384, ['silver', 'black', 'white']],
  ['Keurig® K-Classic® Coffee Maker', 55.99, 89.99, 169.99, '4.2', 3395, ['red', 'black', 'blue']],
  ['K-Supreme® Single Serve Coffee Maker Gen 2', 29.99, 109.99, 169.99, '4.8', 389, ['black', 'silver']],
  ['K-Mini Plus® Single Serve Coffee Maker', 29.99, 55, 119.99, '4.0', 2696, ['black', 'white', 'blue', 'silver']],
  ['K-Mini Mate® Plus Coffee Maker', 24.99, 89.99, 109.99, '4.9', 142, ['lavender', 'black', 'white']],
  ['K-Mini Mate® Coffee Maker', 19.99, 49.99, 89.99, '4.8', 197, ['mint', 'black', 'red', 'white', 'blue']],
  ['K-Slim® Single Serve Coffee Maker', 55.99, 79.99, 149.99, '4.1', 1782, ['blue', 'black', 'white', 'red']],
  ['Keurig® K-Café® Barista Bar Single Serve Coffee Maker and Frother', 29.99, 109.99, 139.99, '4.7', 279, ['black']],
];

export const products = catalog.map(([name, starter, deal, original, rating, reviews, finishes], index) => ({
  name,
  starter,
  deal,
  original,
  rating,
  reviews,
  colors: finishes.map((finish) => colors[finish]),
  image: `${import.meta.env.BASE_URL}products/brewer-${index + 1}.jpg`,
}));

const coupon = (discount) => [`off-${discount}`, `${discount}% OFF – CYBERBREWZ`];

export const banners = [
  ['sale', 'SALE – NO COUPON REQUIRED'],
  coupon(50),
  coupon(20),
  coupon(25),
  coupon(30),
  coupon(40),
  coupon(15),
  null,
  null,
  ['sale', 'SALE – NO COUPON REQUIRED'],
];
