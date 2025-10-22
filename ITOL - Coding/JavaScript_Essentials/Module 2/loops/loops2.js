const tennis = [
    "wilson",
    "head",
    "yonex",
    "babolat",
];

let text = ""; 

for (let i = 0; i < tennis.length; i++){
    text = text +tennis[i] + "<br>";
}

document.getElementById("book-list").innerHTML = text;