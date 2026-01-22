function calculateEMI() {
    let amount = document.getElementById("amount").value;
    let rate = document.getElementById("rate").value;
    let time = document.getElementById("time").value;

    if (!amount || !rate || !time) {
        alert("Please fill all fields");
        return;
    }

    let monthlyRate = rate / (12 * 100);
    let months = time * 12;

    let emi = (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
              (Math.pow(1 + monthlyRate, months) - 1);

    document.getElementById("result").innerText =
        "Estimated Monthly EMI: ₹ " + emi.toFixed(2);
}

function scrollToCalculator() {
    document.getElementById("calculator")
        .scrollIntoView({ behavior: "smooth" });
}

/* Reveal on scroll */
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
    reveals.forEach(section => {
        const top = section.getBoundingClientRect().top;
        const height = window.innerHeight;

        if (top < height - 100) {
            section.classList.add("active");
        }
    });
});
