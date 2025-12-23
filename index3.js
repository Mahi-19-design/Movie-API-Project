var card = document.querySelector(".card")

function displayData(data) {
    const baseUrl = "https://image.tmdb.org/t/p/w500";

    var img = document.createElement('img');
    var src = baseUrl + data.poster_path; 
    img.setAttribute('src', src);
    img.setAttribute('alt', data.title);

    var p1 = document.createElement('p');
    p1.innerHTML = "<strong>Title:</strong> " + data.title;

    var p2 = document.createElement('p');
    p2.innerHTML = "<strong>Description:</strong> " + data.overview;

    var p3 = document.createElement('p');
    p3.innerHTML = "<strong>Release Date:</strong> " + data.release_date;

    var p4 = document.createElement('p');
    p4.innerHTML = "<strong>Language:</strong> " + data.original_language;

    var p5 = document.createElement('p');
    p5.innerHTML = "<strong>Popularity:</strong> " + data.popularity;

    var div = document.createElement('div');
    div.appendChild(img);
    div.appendChild(p1);
    div.appendChild(p2);
    div.appendChild(p3);
    div.appendChild(p4);
    div.appendChild(p5);

    card.appendChild(div);
    console.log(div)
}


function loadApi(){
fetch("https://api.themoviedb.org/3/movie/popular?api_key=24eb1444d81d1f57f958b9788b45b6c9")
.then((Response) => Response.json())
.then((data) => {
    console.log(data)
    for(let i = 0 ;i<data.results.length ; i++){
        displayData(data.results[i])
    }
})
}





window.onload = loadApi;