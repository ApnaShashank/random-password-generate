const btnEl = document.querySelector(".btn");
const inputEl = document.getElementById("input");
const copyIconEl = document.querySelector(".ri-file-copy-line");
const alertContainerEl = document.querySelector(".alert-container");

btnEl.addEventListener("click", createPassword);


copyIconEl.addEventListener("click", () => {
    if (!inputEl.value) return;

    inputEl.select();
    inputEl.setSelectionRange(0, 99999);
    document.execCommand("copy");

   
    alertContainerEl.textContent = "Password Copied!";
    alertContainerEl.classList.remove("active");

    setTimeout(() => {
        alertContainerEl.classList.add("active");
    }, 2000);
});

function createPassword() {
    const chars =
        "0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*()ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const passwordLength = 14;
    let password = "";

    for (let i = 0; i < passwordLength; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }

    inputEl.value = password;
}
