let button = document.getElementById('myButton');
let para = document.getElementById('mypara');
let author = document.getElementById('author');
button.addEventListener('click', async function() {
   let data = await fetch('https://dummyjson.com/quotes');
   data = await data.json();
   let quotes = data.quotes;
   let num = Math.floor(Math.random() * quotes.length)
   para.textContent = quotes[num].quote;
   author.textContent = quotes[num].author;
   console.log(para.textContent)
});
