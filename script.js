// async function getJoke() {
//     try {

//         const res = await fetch("https://v2.jokeapi.dev/joke/Any");

//         const data = await res.json();

//         if(data.type === "single"){
//             document.getElementById("joke").innerText = data.joke;
//         }else{
//             document.getElementById("joke").innerText =
//             data.setup + " - " + data.delivery;
//         }

//     } catch(error){
//         console.log("Error:", error);
//     }
// }
async function getJoke() {
  const res = await fetch("https://v2.jokeapi.dev/joke/Any");
  const data = await res.json();

  const jokeElement = document.getElementById("joke");

  if (data.type === "single") {
    jokeElement.innerText = data.joke;
  } else {
    jokeElement.innerText = data.setup + " - " + data.delivery;
  }
}
