
var Cashier = function(n, discount, products, prices) {
    this.n = n;
    this.discount = discount;
    this.count = 0;

    this.priceMap = new Map();

    for (let i = 0; i < products.length; i++) {
        this.priceMap.set(products[i], prices[i]);
    }
};

Cashier.prototype.getBill = function(product, amount) {
    this.count++;

    let bill = 0;

    for (let i = 0; i < product.length; i++) {
        bill += this.priceMap.get(product[i]) * amount[i];
    }

    if (this.count % this.n === 0) {
        bill = bill * (100 - this.discount) / 100;
    }

    return bill;
};
