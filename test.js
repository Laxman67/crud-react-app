function throttle(fn, delay) {
  let lastCall = 0;

  return function () {
    let now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      fn();
    }
  };
}

// Function to test
function sayHello() {
  console.log("Hello 🚀", new Date().toLocaleTimeString());
}

// Throttled version (runs max once per 2 sec)
const throttledHello = throttle(sayHello, 3000);

// Call it multiple times quickly
// setInterval(throttledHello, 300);
throttledHello();
