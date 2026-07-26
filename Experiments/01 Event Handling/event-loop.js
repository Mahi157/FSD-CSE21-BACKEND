console.log("synchronous: start");

process.nextTick(() => console.log("process.nextTick"));
Promise.resolve().then(() => console.log("promise microtask"));
setTimeout(() => console.log("setTimeout"), 0);
setImmediate(() => console.log("setImmediate"));

console.log("synchronous: end");
