class Invoice {
    #brand;
    #client;
    // #items;
    // #total;
    // #ivaType;
    // #calculateTotal;
    // showTotal;
    // showInvoice;

    constructor(brand, client) {
        this.#brand = brand;
        this.#client = client;
        // this.#items = items;
        // this.#total = total;
        // this.#ivaType = ivaType;
    }

    printInvoice() {
        return {
            brand: this.#brand,
            client: this.#client
        };
    }
}

export default Invoice;

