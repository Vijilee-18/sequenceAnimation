const box = document.getElementById("box");

function startAnimation() {

    
    box.style.transform = "translateX(300px)";

    setTimeout(() => {

        
        box.style.backgroundColor = "blue";

        setTimeout(() => {

            
            box.style.transform = "translateX(300px) rotate(360deg)";

        }, 1000);

    }, 1000);
}