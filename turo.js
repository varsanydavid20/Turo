
function szamol() {
    let mezo = document.getElementById("fo");
    let fo = Number(mezo.value);

    if (fo < 1 || !Number.isInteger(fo)) {
        return;
    }

    document.getElementById("tej").textContent = fo / 5;
    document.getElementById("tojas").textContent = fo * 2;
    document.getElementById("cukor").textContent = fo;
}

document.getElementById("fo").addEventListener("change", function () {
    if (!this.validity.valid || this.value === "") {
        this.value = 1;
    }

    szamol();
});

szamol();
