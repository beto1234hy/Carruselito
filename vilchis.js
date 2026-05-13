// ======================================
// ELEMENTOS
// ======================================

const imageInput =
document.getElementById("imageInput");

const uploadBtn =
document.getElementById("uploadBtn");

const carousel =
document.getElementById("carousel");

const imageList =
document.getElementById("imageList");

// ======================================
// IMÁGENES BASE
// ======================================

let defaultImages = [

    "imagenes/liz.jpg",
    "imagenes/lizi.jpg",
    "imagenes/mendoza.jpg",
    "imagenes/Vil.jpg",
    "imagenes/Vilc.jpg",
    "imagenes/Vilchis.jpg"

];

// ======================================
// STORAGE
// ======================================

let savedImages =
JSON.parse(localStorage.getItem("gallery")) || [];

// ======================================
// UNIR
// ======================================

let images = [

    ...defaultImages,
    ...savedImages

];

// ======================================
// ACTUAL
// ======================================

let current = 0;

// ======================================
// RENDER
// ======================================

function renderImages(){

    carousel.innerHTML = "";
    imageList.innerHTML = "";

    // ======================================
    // SIN IMÁGENES
    // ======================================

    if(images.length === 0){

        carousel.innerHTML = `

            <div class="empty">

                No hay imágenes

            </div>

        `;

        return;

    }

    // ======================================
    // IMAGEN PRINCIPAL
    // ======================================

    const mainImage =
    document.createElement("img");

    mainImage.src = images[current];

    mainImage.classList.add(
        "main-carousel-image"
    );

    carousel.appendChild(mainImage);

    // ======================================
    // GALERÍA
    // ======================================

    images.forEach((img,index)=>{

        const card =
        document.createElement("div");

        card.classList.add("image-card");

        card.innerHTML = `

            <img src="${img}">

            <div class="card-buttons">

                <button
                class="delete-btn">

                    Eliminar

                </button>

            </div>

        `;

        // CAMBIAR IMAGEN

        card.querySelector("img")
        .addEventListener("click",()=>{

            current = index;

            renderImages();

        });

        // ELIMINAR

        card.querySelector(".delete-btn")
        .addEventListener("click",()=>{

            deleteImage(index);

        });

        imageList.appendChild(card);

    });

}

// ======================================
// SUBIR
// ======================================

uploadBtn.addEventListener("click",()=>{

    const files =
    imageInput.files;

    if(files.length === 0){

        alert(
        "Selecciona imágenes"
        );

        return;

    }

    Array.from(files).forEach(file=>{

        // VALIDAR

        if(!file.type.startsWith("image/")){

            alert(
            "Solo imágenes"
            );

            return;

        }

        const reader =
        new FileReader();

        reader.onload =
        function(e){

            savedImages.push(
                e.target.result
            );

            // GUARDAR

            localStorage.setItem(

                "gallery",

                JSON.stringify(
                    savedImages
                )

            );

            // ACTUALIZAR

            images = [

                ...defaultImages,
                ...savedImages

            ];

            renderImages();

        };

        reader.readAsDataURL(file);

    });

});

// ======================================
// ELIMINAR
// ======================================

function deleteImage(index){

    // NO BORRAR BASE

    if(index < defaultImages.length){

        alert(
        "No puedes borrar imágenes base"
        );

        return;

    }

    // POSICIÓN REAL

    const realIndex =

    index - defaultImages.length;

    savedImages.splice(realIndex,1);

    // GUARDAR

    localStorage.setItem(

        "gallery",

        JSON.stringify(savedImages)

    );

    // ACTUALIZAR

    images = [

        ...defaultImages,
        ...savedImages

    ];

    // AJUSTAR

    if(current >= images.length){

        current = 0;

    }

    renderImages();

}

// ======================================
// SIGUIENTE
// ======================================

function nextImage(){

    if(images.length === 0)
    return;

    current++;

    if(current >= images.length){

        current = 0;

    }

    renderImages();

}

// ======================================
// ANTERIOR
// ======================================

function prevImage(){

    if(images.length === 0)
    return;

    current--;

    if(current < 0){

        current =
        images.length - 1;

    }

    renderImages();

}

// ======================================
// BOTONES
// ======================================

document
.getElementById("next")
.addEventListener("click",nextImage);

document
.getElementById("prev")
.addEventListener("click",prevImage);

// ======================================
// INICIAR
// ======================================

renderImages();