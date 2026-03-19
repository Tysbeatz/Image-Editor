let filters = {
    brightness: {
        value:100,
        min:0,
        max:200,
        unit:"%",
    },
    contrast: {
        value:100,
        min:0,
        max:200,
        unit:"%",
    },
    saturation: {
        value:100,
        min:0,
        max:200,
        unit:"%",

    },
    hueRotation: {
        value:0,    
        min:0,
        max:360,
        unit:"deg",
    },
    blur: {
        value:0,
        min:0,
        max:20,
        unit:"px",
    },
    grayscale: {
        value:0,
        min:0,
        max:100,
        unit:"%",
    },
    sepia: {
        value:0,
        min:0,
        max:100,
        unit:"%",
    },
    opacity: {
        value:100,
        min:0,
        max:100,
        unit:"%",
    },
    invert: {
        value:0,
        min:0,
        max:100,
        unit:"%",

    },
}

const imageCanvas = document.querySelector("#image-canvas");
const imageInput = document.querySelector("#image-input");
const CanvasCtx = imageCanvas.getContext("2d");
const resetButton = document.querySelector("#reset-button");
const downloadButton = document.querySelector("#download-button");
let file = null;
let image = null;

const filtersContainer = document.querySelector(".filters");
downloadButton.addEventListener("click",()=>{
    const link = document.createElement("a");
    link.download = "edited-image.png";
    link.href = imageCanvas.toDataURL();
    link.click();
});

resetButton.addEventListener("click",()=>{
     filters = {
    brightness: {
        value:100,
        min:0,
        max:200,
        unit:"%",
    },
    contrast: {
        value:100,
        min:0,
        max:200,
        unit:"%",
    },
    saturation: {
        value:100,
        min:0,
        max:200,
        unit:"%",

    },
    hueRotation: {
        value:0,    
        min:0,
        max:360,
        unit:"deg",
    },
    blur: {
        value:0,
        min:0,
        max:20,
        unit:"px",
    },
    grayscale: {
        value:0,
        min:0,
        max:100,
        unit:"%",
    },
    sepia: {
        value:0,
        min:0,
        max:100,
        unit:"%",
    },
    opacity: {
        value:100,
        min:0,
        max:100,
        unit:"%",
    },
    invert: {
        value:0,
        min:0,
        max:100,
        unit:"%",

    },
}
applyFilters();
filtersContainer.innerHTML = "";
createFilters();

})
    
 

function createFilterElement(name, unit = "%",value,min,max){
    const div = document.createElement("div");
    div.classList.add("filters");

    const input = document.createElement("input");
    input.type = "range";
    input.value = value;
    input.min = min;
    input.max = max;
    input.id = name;

    const p =document.createElement("p");
    p.innerText = name

    div.appendChild(p);
    div.appendChild(input);

    input.addEventListener("input",(event)=>{
        filters[name].value = input.value;
        applyFilters();
    })
    

    return div;
}

function createFilters(){

    Object.keys(filters).forEach(key=>{
    
        const filterElement = createFilterElement(key,filters[key].unit,filters[key].value,filters[key].min,filters[key].max)
        // console.log(filterElement)
        filtersContainer.appendChild(filterElement);
    
    })
}
createFilters();


imageInput.addEventListener("change",(event)=>{
    const file = event.target.files[0];
    imageCanvas.style.display = "block";
    const imagePlaceholder = document.querySelector(".placeholder");
    imagePlaceholder.style.display = "none";
    console.log(file)
    const img = new Image();
    img.src = URL.createObjectURL(file);
    img.onload = () =>{
        image = img;
        imageCanvas.width = img.width;  
        imageCanvas.height = img.height;

        CanvasCtx.drawImage(img,0,0);

    }

})

function applyFilters(){
    CanvasCtx.clearRect(0,0,imageCanvas.width,imageCanvas.height);
    CanvasCtx.filter = `brightness(${filters.brightness.value}${filters.brightness.unit} )
    contrast(${filters.contrast.value}${filters.contrast.unit} )
    saturate(${filters.saturation.value}${filters.saturation.unit} )
    hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit} )
        blur(${filters.blur.value}${filters.blur.unit} )
        grayscale(${filters.grayscale.value}${filters.grayscale.unit} )
        sepia(${filters.sepia.value}${filters.sepia.unit} )
        opacity(${filters.opacity.value}${filters.opacity.unit} )
        invert(${filters.invert.value}${filters.invert.unit} )
        
        `.trim();
    CanvasCtx.drawImage(image,0,0);
}

