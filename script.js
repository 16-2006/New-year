document.addEventListener("DOMContentLoaded", function() {
    const year2024 = document.getElementById("year2024");
    const year2025 = document.getElementById("year2025");
    const container = document.querySelector(".year-container");

    // Adding light and flower effects
    createLights();
    createFlowers();

    setTimeout(() => {
        year2024.classList.add("exit-left");
        year2025.classList.add("enter-right");
    }, 5000);
    year2025.classList.add(" enter-right");
    
    // Wait 2 seconds before starting the transition

    function createLights() {
        for (let i = 0; i < 50; i++) {
            let light = document.createElement("div");
            light.className = "light";
            light.style.left = `${Math.random() * 100}vw`;
            light.style.top = `${Math.random() * 100}vh`;
            container.appendChild(light);
        }
    }
    

    
    function createFlowers() {
        for (let i = 0; i < 20; i++) {
            let flower = document.createElement("div");
            flower.className = "flower";
            flower.style.left = `${Math.random() * 100}vw`;
            flower.style.top = `${Math.random() * 100}vh`;
            container.appendChild(flower);
        }
    }
});
