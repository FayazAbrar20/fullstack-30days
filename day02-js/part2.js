const prices = [100, 250, 85, 400];
const withVat = prices.map((n) => n +n* 0.1);
console.log(withVat);

let ab90 = prices.filter((n)=> n>90);
console.log(ab90)

const expensiveWithVat  = prices.filter((n)=> n > 90).map((n) => n +n* 0.1);

console.log(expensiveWithVat )
const vatPricesAbove90  = prices.map((n) => n +n* 0.1).filter((n)=> n > 95);
console.log(vatPricesAbove90 )
