let btn = document.querySelector("button");
btn.addEventListener("click", async() =>{
    let fact = await getFacts();
    console.log(fact);
    let p = document.querySelector("#result");
    p.innerText = fact;
});
let url = "https://catfact.ninja/fact";

async function getFacts() {
    try{
        let res = await axios.get(url);
        return res.data.fact;
    } catch(e){
        console.log("Error - ", e);
        return "No fact found";
    }
}

let btn2 = document.querySelector("#dog");
let url2 = "https://dog.ceo/api/breeds/image/random";

btn2.addEventListener("click", async() => {
    let link = await getImage();
    let img =document.querySelector("#result2");
    img.setAttribute("src", link);
});
async function getImage() {
    try{
        let res2 = await axios.get(url2);
        return res2.data.message;
    } catch(e){
        console.log("Error - ", e);
        return "No Image found";
    }
}