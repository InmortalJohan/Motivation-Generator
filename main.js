const apiUrl="https://api.adviceslip.com/advice";

 async function getAdvice(){
    try{
        const res= await fetch(apiUrl);
        const data= await res.json();
        const advice = data.slip;

        document.querySelector("#number h2").textContent = `ADVICE #${advice.id}`;
        document.querySelector(".qoute").textContent = `"${advice.advice}"`;

    } catch(error){
        console.error('fel vid hämtning',error);
    }
 }

 getAdvice();

 document.querySelector(".makeNew").addEventListener("click", getAdvice);