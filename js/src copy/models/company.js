class Company {
  #name;
  #address;
  #phone;
  #nif;

  constructor(name, address, phone, nif) {
    this.#name = name;
    this.#address = address;
    this.#phone = phone;
    this.#nif = nif;
  }

  //seters & geters
  get name() {
    return this.#name;
  }
  get address() {
    return this.#address;
  }
  get phone() {
    return this.#phone;
  }
  get nif() {
    return this.#nif;
  }
  getCompanyInfo() {
    return `Company Name: ${this.#name}\nAddress: ${this.#address}\nPhone: ${this.#phone}\nNIF: ${this.#nif}`;
  }
}
export default Company;
