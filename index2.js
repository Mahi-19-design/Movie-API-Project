var card1 = document.querySelector(".card1")
function showMovies(data){
   //  const baseUrl = "https://image.tmdb.org/t/p/w500";

    var img = document.createElement('img');
   // var src = baseUrl + data.poster_path;
    // img.setAttribute('src', src);
    img.setAttribute('src', data["#IMG_POSTER"]);
  
img.style.width = "200px";
img.style.height = "300px";
    var p1 = document.createElement('p');
    p1.innerHTML = "<strong>Title:</strong> " + data["#TITLE"];

    var p2 = document.createElement('p');
    p2.innerHTML = "<strong>Actors:</strong> " + data["#ACTORS"];

    var p3 = document.createElement('p');
    p3.innerHTML = "<strong>Release Year:</strong> " + data["#YEAR"];

    

    var p5 = document.createElement('p');
    p5.innerHTML = "<strong>Popularity:</strong> " + data["#RANK"];

    var div = document.createElement('div');
    div.appendChild(img);
    div.appendChild(p1);
    div.appendChild(p2);
    div.appendChild(p3);
 
    div.appendChild(p5);

    card1.appendChild(div);
    console.log(div);
}



function loadMovies(){
// var letter = movies.value.trim();
var letter =  localStorage.getItem("searched")
fetch(`https://imdb.iamidiotareyoutoo.com/search?q=${letter}`)
.then((response) => response.json())
.then((data) => {
    console.log(data)

   for(let i = 0 ; i<data.description.length ; i++){
    showMovies(data.description[i])
   }
})    
}

window.onload = loadMovies;