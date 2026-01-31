// ===== SLIDER FUNCTIONALITY =====

const sliderImage = document.querySelector(".slider-image img");
const leftArrow = document.querySelector(".slider i:nth-of-type(1)");
const rightArrow = document.querySelector(".slider i:nth-of-type(2)");

let currentSlideIndex = 0;

// Display the current slide
function showSlide(index) {
   sliderImage.src = homedata[index].source;
   sliderImage.alt = homedata[index].title;
}

// Go to previous slide
function previousSlide() {
   currentSlideIndex = (currentSlideIndex - 1 + homedata.length) % homedata.length;
   showSlide(currentSlideIndex);
}

// Go to next slide
function nextSlide() {
   currentSlideIndex = (currentSlideIndex + 1) % homedata.length;
   showSlide(currentSlideIndex);
}

// Add click listeners to arrows
leftArrow.addEventListener("click", previousSlide);
rightArrow.addEventListener("click", nextSlide);

// Initialize slider with first image
showSlide(currentSlideIndex);


// ===== DISPLAY AVAILABLE MOVIES =====

const movies = document.querySelector(".movies-area")


moviedata.map(({moviename,source,movieyear,rating})=> {
   const newElement = document.createElement("div");
   newElement.classList.add("movie-card");
   newElement.innerHTML = `
    <div class="movie-card">
            <img src=${source} alt="">
            <h2>${moviename}</h2>
            <div class="bottom">
             <div class="details">
                <p>Year: ${movieyear}</p>
                <p>Rating: <i class="bx bx-star"></i>${rating}</p>
             </div>
             <button>Watch Now</button>
            </div>
        </div>
   `

   movies.appendChild(newElement)
})


// ===== SEARCH FUNCTIONALITY =====

const searchInput = document.querySelector(".search input")

function displayMovies(moviesToShow) {
   movies.innerHTML = "";
   if(moviesToShow.length === 0) {
      movies.innerHTML = "<p style='grid-column: 1/-1; text-align: center; padding: 20px;'>No movies found</p>";
      return;
   }
   moviesToShow.map(({moviename,source,movieyear,rating}) => {
      const newElement = document.createElement("div");
      newElement.classList.add("movie-card");
      newElement.innerHTML = `
       <div class="movie-card">
               <img src=${source} alt="">
               <h2>${moviename}</h2>
               <div class="bottom">
                <div class="details">
                   <p>Year: ${movieyear}</p>
                   <p>Rating: <i class="bx bx-star"></i>${rating}</p>
                </div>
                <button>Watch Now</button>
               </div>
           </div>
      `
      movies.appendChild(newElement)
   })
}

searchInput.addEventListener("input", (event) => {
   const searchTerm = searchInput.value.toLowerCase().trim();
   
   if(searchTerm === "") {
      displayMovies(moviedata);
   } else {
      const filteredMovies = moviedata.filter(movie => movie.moviename.toLowerCase().includes(searchTerm));
      displayMovies(filteredMovies);
   }
})