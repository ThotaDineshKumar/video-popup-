const btnEl = document.querySelector(".btn");
const closeEl = document.querySelector(".close-icon");
const tconEl = document.querySelector(".tcontainer");
const videoEl = document.querySelector("video");

btnEl.addEventListener("click", ()=>{
          tconEl.classList.remove("active");
});

closeEl.addEventListener("click", ()=>{
          tconEl.classList.add("active");
          videoEl.pause();
          videoEl.currentTime = 0;
});