function showInfo(type) {
    const info = document.getElementById("infoText");
    const box = document.getElementById("infoBox");

    if(type === "oud") {
        info.innerHTML = "Oud Wood — тёплый древесный аромат с нотами уда и ванили.";
    }
    if(type === "tobacco") {
        info.innerHTML = "Tobacco Vanille — сладкий табак с пряной ванилью.";
    }
    if(type === "lost") {
        info.innerHTML = "Lost Cherry — насыщенная вишня, ликёр и миндаль.";
    }
    if(type === "vanilla") {
        info.innerHTML = "Vanilla Sex — гурманская ваниль с нотами сандала и бобов тонка.";
    }
    if(type === "neroli") {
        info.innerHTML = "Neroli Portofino — свежий цитрус, нероли и мускус.";
    }

    box.style.display = "block";
}

function closeInfo() {
    document.getElementById("infoBox").style.display = "none";
}
