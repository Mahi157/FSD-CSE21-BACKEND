const { EventEmitter } = require("node:events");

class Element extends EventEmitter {
  addEventListener(type, listener) {
    this.on(type, listener);
  }

  dispatchEvent(type, detail = {}) {
    this.emit(type, { type, target: this, ...detail });
  }
}

const button = new Element();
button.addEventListener("click", (event) => {
  console.log(`Simulated ${event.type} event on the button`);
});
button.dispatchEvent("click");
