import Product from "./Product.js";

class Item {
    #product;
    #quantity;

    constructor(product, quantity) {
        this.#product = product;
        this.#quantity = quantity;
    }

    getProduct() {
        return this.#product;
    }

    getQuantity() {
        return this.#quantity;
    }

    getTotal() {
        return this.#product.getTotal() * this.#quantity;
    }
}

export default Item;
