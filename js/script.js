function copyText(btn) {
  const text = btn.innerText;
  navigator.clipboard.writeText(text).then(() => {
    btn.innerText = "✔️ Kopyalandı";
    setTimeout(() => {
      btn.innerText = text;
    }, 800);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".copiable-row").forEach((btnContainer) => {
    btnContainer.addEventListener("click", () => {
      copyText(btnContainer.querySelector("button"));
    });
  });
});
