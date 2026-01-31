// Display movies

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



// Display current banner info


const bannerImg = document.querySelector(".slider-image img");
const leftarrow = document.querySelector(".slider i:nth-of-type(1)")
const rightarrow = document.querySelector(".slider i:nth-of-type(2)")
const bannerTitle = document.querySelector(".text span")


let currentIndex = 0;


const showSlide=(initialIndex) => {
      bannerImg.src = homedata[initialIndex].source
      bannerTitle.textContent = homedata[initialIndex].title
      bannerImg.alt = homedata[initialIndex].title
}



// forward slide info

const forwardSlide = () => {
        currentIndex = (currentIndex + 1  ) % homedata.length
         showSlide(currentIndex)
}

rightarrow.onclick = () => {
    forwardSlide()
}


const backwardslide = () => {
    currentIndex = (currentIndex-1 + homedata.length) % homedata.length
    showSlide(currentIndex)
}

leftarrow.onclick = () => {
    backwardslide()
}

// Show current slide

showSlide(currentIndex)