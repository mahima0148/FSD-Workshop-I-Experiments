const EventEmitter = require("events");

console.log("1. Start (Synchronous)");

// EventEmitter (Event-Driven Programming)
const emitter = new EventEmitter();
emitter.on("greet", (name) => {
  console.log(`2. Event Triggered: Hello, ${name}! (Synchronous listener)`);
});
emitter.emit("greet", "Mahima");

// Macrotask: Timers phase
setTimeout(() => {
  console.log("6. setTimeout (0ms) - Timers Phase");
}, 0);

// Macrotask: Check phase
setImmediate(() => {
  console.log("7. setImmediate - Check Phase");
});

// Microtask: Promise
Promise.resolve().then(() => {
  console.log("5. Promise.then() - Microtask Queue");
});

// Highest priority Microtask: process.nextTick
process.nextTick(() => {
  console.log("4. process.nextTick() - Next Tick Queue");
});

console.log("3. End (Synchronous)");