
function createButton(){
    const resetButton = document.createElement("button");
    resetButton.textContent = "Reset";
    container.appendChild(resetButton);


    
}




function createDivs(gridAmount){
    for(let i = 0; i < gridAmount; i++){
        let divRows = document.createElement("div");
        divRows.classList.add(`box-holders`, `row-${i+1}`);

        if(divRows){
            container.appendChild(divRows);
            console.log(`Box Holder Added: ${i + 1}`);

            let divParent = document.querySelector(`.box-holders.row-${i+1}`);

            for(let n = 0; n < gridAmount; n++){
                let divBoxes = document.createElement("div");
                divBoxes.classList.add("boxes");
                if(divBoxes){
                    console.log(`Box Added: ${n + 1}`);
                    divParent.appendChild(divBoxes);
                }
            }   

        }
        
        
    }
}

function getGridAmount(){
    while(true){
        let amount = prompt("How many sides do your grid has (max: 100): ")
        if(amount > 100) {
            alert("Max is 100");
            continue;
        } 

        return amount;
    }
}



const container = document.querySelector("#container");
createButton();

const btn = document.querySelector("button");

btn.addEventListener("click", () => {
    let boxHolders = document.querySelectorAll(".box-holders")
    if(boxHolders){
        boxHolders.forEach(row => {
            row.remove();
        })
    }

    gridAmount = getGridAmount();
    createDivs(gridAmount);

    const boxes = document.querySelectorAll(".boxes")
    boxes.forEach((box) => {

        
        box.addEventListener("mouseover", () => {
            let currentOpacity = Number(box.style.opacity || 0);
            if(currentOpacity < 1) {
                box.style.opacity = currentOpacity + 0.1;
            }
            
        })
    })
})


btn.click();



