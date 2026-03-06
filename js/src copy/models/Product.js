class Product {

    #description;
    #quantity;
    #unitPrice;


    constructor( description, quantity, unitPrice) {
      
        this.#description = description;
        this.#quantity = quantity;
        this.#unitPrice = unitPrice;
    }

   

    getDescription() {
        return this.#description;
    }
    
    getQuantity() {
        return this.#quantity;
    }

    getTotal() {
        return this.#quantity * this.#unitPrice;
    }

    renderline() {
        return `${this.#description} - Quantity: ${this.#quantity} - Unit Price: $${this.#unitPrice} - Total: $${this.getTotal()}`;
    }
}

export default Product;

