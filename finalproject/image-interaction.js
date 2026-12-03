let images = document.querySelectorAll('.artists img');
console.log(images);



function grayscale(){
   
    for (let i = 0; i < images.length; i++)
    {
        images[i].style.filter =  'grayscale(100%)';
    }

    console.log(this);
    this.style.filter = 'grayscale(10%)';
   

}

  for (let i = 0; i < images.length; i++)
    {
        images[i].addEventListener('pointerover', grayscale);
    }

function color()
{
     for (let i = 0; i < images.length; i++)
    {
        images[i].style.filter =  'grayscale(0%)';
    }
}

for (let i = 0; i < images.length; i++)
    {
       images[i].addEventListener('pointerout', color);
    }


let figureImage = document.querySelector("figure img");
let lightbox = document.querySelector("#lightbox");
let lightboxImage = document.querySelector("#lightbox-image");
let closeButton = document.querySelector(".close");

function openLightbox(){
    lightboxImage.src = figureImage.currentSrc;
    lightboxImage.alt = figureImage.alt;
    lightbox.style.display = "flex";
}

function closeLightbox(event) {
    event.preventDefault();
    event.stopPropagation();
    lightbox.style.display = "none";
}

figureImage.addEventListener("click", openLightbox);

closeButton.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", closeOutsideImage);