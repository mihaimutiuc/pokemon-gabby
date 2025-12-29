let input = document.querySelector(".input")
let buton = document.querySelector(".buton")
let card = document.querySelector(".card")
let id = document.querySelector(".id")
let image = document.querySelector(".image")
let name = document.querySelector(".name")
async function afisarePokemon(pokemon){
  let raspuns = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)
  let data = await raspuns.json()
  console.log(data)
  name.textContent=data.name;
  id.textContent="#"+data.id;
  image.src=data.sprites.other.dream_world.front_default
  
}
buton.addEventListener("click",function(){
  card.style.display="block"
  let pokemon = input.value 
  afisarePokemon(pokemon)
  input.value=""
})