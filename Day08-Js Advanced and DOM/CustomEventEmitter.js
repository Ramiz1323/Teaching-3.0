class EventEmitter {
  constructor() {
    this.events = new Map();
  }

  //Register an event listeners
  on(event, callback) {
    if (typeof callback !== "function") {
      throw new Error("The callback must be a function");
    }

    if (!this.events.has(event)) {
      this.events.set(event, []);
    }

    this.events.get(event).push(callback); //Add CallBack
  }

  //Trigger an Event
  emit(event, data) {
    const listeners = this.events.get(event);
    if (!listeners) {
      return false; //No listeners
    }

    for (const callback of [...listeners]) {
      callback(data);
    }

    return true;
  }

  //Remove an specific listeners
  off(event, callback) {
    const listeners = this.events.get(event);
    if (!listeners) {
      return false; //No listeners
    }

    this.events.set(
      event,
      listeners.filter((fn) => fn !== callback),
    ); //Remove CallBack

    if (this.events.get(event).length === 0) {
      this.events.delete(event);
    }
  }

  // Register a listener that runs once
  once(event, callback) {
    const wrapper = (data) => {
      this.off(event, wrapper);
      callback(data);
    };

    this.on(event, wrapper);
  }
}

const emitter = new EventEmitter();

const loginHandler = (user) => {
  console.log("User logged in: ", user);
}

emitter.on("login", loginHandler);

emitter.once("payment", (amount)=>{
    console.log("Payment Recieved: ", amount);
})

emitter.emit("login", "Ramiz");
emitter.emit("payment", 1000);
emitter.emit("payment", 500);

emitter.off("login", loginHandler);

emitter.emit("login", "Ramiz");