import { initializeApp } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-app.js"
import { getDatabase, ref, push, onValue } from "https://www.gstatic.com/firebasejs/9.15.0/firebase-database.js"


const appSetting = {
  databaseURL: "https://lucia-ramon-81007-default-rtdb.europe-west1.firebasedatabase.app/"
}

const app = initializeApp(appSetting)
const database = getDatabase(app)
const itemsInDB = ref(database, "viajes")


const addButtonEl = document.getElementById("add-button")
const york = document.getElementById("york")
const roma = document.getElementById("roma")
const tokyo = document.getElementById("tokyo")
const paris = document.getElementById("paris")
const otro = document.getElementById("otro")
const lista = document.getElementById("lista")
const londres = document.getElementById("londres")


addButtonEl.addEventListener("click", function(){

  let preferencias = {
    york: york.value,
    paris: paris.value,
    roma: roma.value,
    tokyo: tokyo.value,
    otro: otro.value,
    londres: londres.value
  }

  push(itemsInDB, preferencias)


  york.value = ""
  paris.value = ""
  roma.value = ""
  tokyo.value = ""
  otro.value = ""
  londres.value = ""

})


function addElement(e){

  let item = document.createElement("li")

  let londres = document.createElement("h2")
  londres.innerHTML = e.londres

  let paris = document.createElement("h2")
  paris.innerHTML = e.paris

  let tokyo = document.createElement("h2")
  tokyo.innerHTML = e.tokyo

  let roma = document.createElement("h2")
  roma.innerHTML = e.roma

  let york = document.createElement("h2")
  york.innerHTML = e.york

  let otro = document.createElement("h2")
  otro.innerHTML = e.otro


  item.appendChild(londres)
  item.appendChild(paris)
  item.appendChild(tokyo)
  item.appendChild(roma)
  item.appendChild(york)
  item.appendChild(otro)

 
  lista.appendChild(item)
}


onValue(itemsInDB, function(snapshot){

  lista.innerHTML = ""

  if (snapshot.exists()){
    let resultados = Object.values(snapshot.val())

    resultados.forEach(function(item){
      addElement(item)
    })
  }

})



