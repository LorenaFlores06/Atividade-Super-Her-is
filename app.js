function initialLoad(){

    fetch("https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/all.json")
    .then(function(response){
        return response.json();
    })
    .then(function(data){
        setHeroesList(data)
    })
}

function setHeroesList(heroes){
    heroes.forEach(function(heroi){
        insertHeroes(heroi)
    });
}

function insertHeroes(heroi){
    const divList = document.getElementById("section-list");
    const divItem = document.createElement("div")

    const element = document.createElement("p");
    element.innerHTML = heroi.name;
    divItem.appendChild(element);

    const elementImg = document.createElement("img");
    elementImg.src = getImageUrl(heroi.images.lg)
    divItem.appendChild(elementImg);

    divList.appendChild(divItem)
}

function getImageUrl(urlImage){
    return urlImage
}


