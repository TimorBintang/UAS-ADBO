class GuitarSpec {
  constructor(builder, model, type, backWood, topWood) {
    this.builder = builder;
    this.model = model;
    this.type = type;
    this.backWood = backWood;
    this.topWood = topWood;
  }

  getBuilder() {
    return this.builder;
  }

  getModel() {
    return this.model;
  }

  getType() {
    return this.type;
  }

  getBackWood() {
    return this.backWood;
  }

  getTopWood() {
    return this.topWood;
  }
}

class Guitar {
  constructor(serialNumber, price, spec) {
    this.serialNumber = serialNumber;
    this.price = price;
    this.spec = spec;
  }

  getSerialNumber() {
    return this.serialNumber;
  }

  getPrice() {
    return this.price;
  }

  setPrice(newPrice) {
    this.price = newPrice;
  }

  getSpec() {
    return this.spec;
  }
}

const fenderSpec = new GuitarSpec(
  "Fender", 
  "Stratocaster", 
  "Electric", 
  "Alder", 
  "Alder"
);

const myGuitar = new Guitar("V95603", 1499.99, fenderSpec);

console.log(`Gitar Seri: ${myGuitar.getSerialNumber()}`);
console.log(`Dibuat oleh: ${myGuitar.getSpec().getBuilder()}`);
console.log(`Model: ${myGuitar.getSpec().getModel()}`);
console.log(`Harga: $${myGuitar.getPrice()}`);