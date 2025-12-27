const startButton = document.getElementById("startButton");
const box1 = document.getElementById("box1");
const box2 = document.getElementById("box2");
const box3 = document.getElementById("box3");
const box4 = document.getElementById("box4");
const box = document.getElementsByClassName("box");
const display = document.getElementById("display");
const displayContainer = document.getElementById("displayContainer");
const display2 = document.getElementById("display2");

let score = 0;
let order = [];

function makePressable(type){
    if(type === "remove"){
        for(let i = 0; i < box.length; i++){
            box[i].classList.remove("boxPressable");
        }
    }
    else if(type === "add"){
        for(let i = 0; i < box.length; i++){
            box[i].classList.add("boxPressable");
        }
    }
}

function setupGame(){
    // Setup
    if(score === 0){
        display.style.opacity = "1";
        display.style.fontSize = "2rem"
        display.textContent = "Memorise the order"
    }
    else {
        display.style.fontSize = "5rem"
        display.textContent = score;
    }
    display2.style.display = "none";
    startButton.style.display = "none";
    for(let i = 0; i < box.length; i++){
        box[i].style.opacity = "1";
        box[i].onclick = null;
    }
    makePressable("remove");
    game();

    // Game
    function game(){
        makePressable("remove");

        order.push(box[Math.floor(Math.random() * 4)]);

        values = -1;
        showPattern();
        function showPattern(){
            values++;
            setTimeout(() => {
                order[values].style.opacity = 0.25;
                setTimeout(() => {order[values].style.opacity = 1;
                    console.log(values);
                    if(values == order.length - 1) clickingPatternStage();
                    else showPattern();
                }, 250);
            }, 250);
        }

        
    }
    function clickingPatternStage() {
        makePressable("add");
        let userOrder = [];
        
        for(let i = 0; i < box.length; i++){
            box[i].onclick = () => {
                userOrder.push(box[i]);
                let currentIndex = userOrder.length - 1;

                if(userOrder[currentIndex] !== order[currentIndex]){
                    console.log("Wrong");

                    makePressable("remove");

                    display.textContent = "Wrong!"
                    startButton.style.display = "inline-block";
                    startButton.textContent = "Restart Game"

                    display2.textContent = `Score: ${score}`;
                    display2.style.display = "block";

                    score = 0;
                    order = [];
                }
                else if(userOrder.length === order.length){
                    console.log("Sequence complete! Next round");
                    score++;
                    setupGame(); 
                }
                else{
                    console.log("Correct so far!");
                }
            }
        }
    }
}