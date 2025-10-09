const colorBox = document.querySelector('.color-box');
const colorCode = document.querySelector('.color-code');
const generateBtn = document.querySelector('.gener-btn');
const copyBtn = document.querySelector('.copy-btn')


function getRandomColor(){
    const randomColor = Math.floor(Math.random()*16777215).toString(16);
    return "#" + randomColor.padStart(6, "0");

}

function setColor(){
    const newColor = getRandomColor();
    colorBox.style.backgroundColor = newColor;
    colorCode.textContent = newColor;
    document.body.style.backgroundColor = newColor;
}

generateBtn.addEventListener("click", setColor);

copyBtn.addEventListener("click", ()=>{
    navigator.clipboard.writeText(colorCode.textContent);
    copyBtn.textContent = "Copied!";
    setTimeout(()=>(
        copyBtn.textContent = "Copy Code"
    ), 1000);
});

setColor();