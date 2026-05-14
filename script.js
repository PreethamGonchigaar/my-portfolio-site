// Selecting elements from the HTML
const button = document.getElementById('myButton');
const heading = document.getElementById('heading');

// Adding a click event listener
button.addEventListener('click', () => {
    heading.style.color = heading.style.color === 'red' ? 'black' : 'red';
    console.log('Heading color changed!');
});
