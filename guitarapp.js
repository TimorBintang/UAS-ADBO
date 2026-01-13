class GuitarSpec {
  constructor(builder, model, type, backWood, topWood) {
    this.builder = builder;
    this.model = model;
    this.type = type;
    this.backWood = backWood;
    this.topWood = topWood;
  }

  getBuilder() { return this.builder; }
  getModel() { return this.model; }
  getType() { return this.type; }
  getBackWood() { return this.backWood; }
  getTopWood() { return this.topWood; }
}

class Guitar {
  constructor(serialNumber, price, spec) {
    this.serialNumber = serialNumber;
    this.price = price;
    this.spec = spec; 
  }

  getSerialNumber() { return this.serialNumber; }
  getPrice() { return this.price; }
  setPrice(newPrice) { this.price = newPrice; }
  getSpec() { return this.spec; }
}


const spec1 = new GuitarSpec("Fender", "Stratocaster", "Electric", "Alder", "Alder");
const spec2 = new GuitarSpec("Gibson", "Les Paul", "Electric", "Mahogany", "Maple");

const guitar1 = new Guitar("SN12345", 1500.0, spec1);
const guitar2 = new Guitar("SN67890", 2500.0, spec2);

console.log("=== Detail Gitar 1 ===");
console.log(`Serial: ${guitar1.getSerialNumber()}`);
console.log(`Model: ${guitar1.getSpec().getModel()}`);
console.log(`Harga: $${guitar1.getPrice()}`);

console.log("\n=== Detail Gitar 2 ===");
console.log(`Serial: ${guitar2.getSerialNumber()}`);
console.log(`Model: ${guitar2.getSpec().getModel()}`);