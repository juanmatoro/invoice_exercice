import Company from '../src/models/Company.js';
import Invoice from '../src/models/Invoice.js';
import Product from '../src/models/Product.js';
import Item from '../src/models/item.js';

const myCompany = new Company('Tech Solutions', '123 Tech Street, Silicon Valley', '555-1234', '123456789');

const companyClient = new Company('Innovatech', '456 Innovation Drive, Silicon Valley', '555-5678', '987654321');

const invoice = new Invoice(myCompany, companyClient);

const product1 = new Product('Laptop', 1, 1200);
const product2 = new Product('Mouse', 1, 25);
const item1 = new Item(product1, 2);
const item2 = new Item(product2, 5);
const invoiceTotal = item1.getTotal() + item2.getTotal();

console.log(myCompany.getCompanyInfo());
console.log('==========================');
console.log(companyClient.getCompanyInfo());
console.log('---');
console.log(`Description: ${product1.getDescription()} - Quantity: ${item1.getQuantity()} - Item 1 Total: $${item1.getTotal()}`);
console.log(`Description: ${product2.getDescription()} - Quantity: ${item2.getQuantity()} - Item 2 Total: $${item2.getTotal()}`);
console.log(`Invoice Total: $${invoiceTotal}`);
console.log('---');
console.log('Invoice:', invoice.printInvoice());
