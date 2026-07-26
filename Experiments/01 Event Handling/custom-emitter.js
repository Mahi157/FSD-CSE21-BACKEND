const { EventEmitter } = require("node:events");

class WorkshopEmitter extends EventEmitter {
  greet(name) {
    this.emit("greet", name);
  }

  exit(code = 0) {
    this.emit("exit", code);
  }
}

const events = new WorkshopEmitter();
events.on("greet", (name) => console.log(`Hello, ${name}!`));
events.on("exit", (code) => console.log(`Exit event received with code ${code}.`));

events.greet("student");
events.exit();
