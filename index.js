const products = [
    {namn: "Äpple", pris: 19},
    {namn: "Tvål", pris: 79},
    {namn: "Tofs", pris: 9},
    {namn: "Popcorn", pris: 39},
    {namn: "Gardiner", pris: 99}
]

function createList(){

    document.querySelector("ul#products").innerHTML = "";

    products.forEach(produkt => {
        let li = document.createElement("li");
        li.innerText = `${produkt.namn} - ${produkt.pris} kr `

        //Röd färg vid högt pris

        if(produkt.pris > 50){
            li.style.color = "red";
        }

        document.querySelector("ul#products").append(li);
    })


}
//Event Listeners

let btn = document.querySelector("button#showList")

btn.addEventListener("click", createList)