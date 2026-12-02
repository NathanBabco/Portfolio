const hello = document.getElementById("hello");
const helloArray = [
    '<!--Hello World!-->',         // HTML
    'String = "Hello World!"',     // JS
    '#Hello World!',               // Python
    '/*Hello World!*/',            // Java & CSS
    '{"Intro": "Hello World!"}',   // JSON
    'Hello World!'                 // English
  /*'Hola Mundo!',                 // Spanish, I'm still learning that.
    'e4, e5, f2!'                  // Chess is also fun. */
]

console.log("Loaded helloworld.js");

let i = 0;
const intervalId = setInterval(() => {
  hello.textContent = helloArray[i];
  if (i === helloArray.length - 1) {
    clearInterval(intervalId);
    hello.textContent = "Hello World!";
  } else {
    i++;
  }
}, 2000);

hello.addEventListener('mouseleave', () => {
    console.log("Hovering")
    hello.textContent = helloArray[Math.floor(Math.random() * 6)];
});