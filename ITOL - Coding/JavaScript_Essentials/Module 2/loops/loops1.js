const library = [
    "lord of the Rings",
    "Catcher in the Rye",
    "wuthering Heights",
    "The Devine Comedy",
    "To kill a Mocking Bird"
];

let text = "";

for (let i = 0; i < library.length; i++) {
    text = text + library[i] + "<br>";
}
// This is the correct way to do print the variable as it uses the least amoutn of code
// Sets the variable i to o
// If the variable i is smaller than array it will add one to i 
// then it prints out the virst value in the array 
// This repeats until thr i varibale it greater than the array 
document.getElementById("book-list").innerHTML = text; 

