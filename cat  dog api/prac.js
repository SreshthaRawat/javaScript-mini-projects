let url = "https://catfact.ninja/fact";
let url2 = "https://dog.ceo/api/breeds/image/random";


let btn =document.querySelector(".cat");
let btn2=document.querySelector(".dog");

btn.addEventListener("click", async ()=> {
    let fact= await getFacts();
    let p= document.querySelector(".resultCat");
    p.innerText =fact;
    
});

btn2.addEventListener("click", async ()=> {
    let link= await getPics();
    let img= document.querySelector(".resultDog");
    img.setAttribute("src",link)
    
});


async function getFacts(){

    try{
        let res= await axios.get(url);
        return res.data.fact;
    }
    catch(e){
        console.log("error: ",e);
        return "No Fact Found";
    }
    
}

async function getPics(){
    try{
        let res= await axios.get(url2);
        return res.data.message;
    }

    catch(e){
        console.log("error:", e);
        return "No god boy founf:(";

    }
}