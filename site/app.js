const intro = document.getElementById("intro");
const main = document.getElementById("mainContent");
const detail = document.getElementById("detail");
const detailText = document.getElementById("detailText");
const toast = document.getElementById("toast");

document.getElementById("startBtn").onclick = () => {
  intro.style.display = "none";
  main.style.display = "block";
};

function goToStart() {
  main.style.display = "none";
  intro.style.display = "flex";
}

function openDetail(nr) {
  const texts = {
    1: "Твоя улыбка делает мой мир светлее.",
    2: "Твоя доброта согревает меня каждый день.",
    3: "Твоя душа - моя самая любимая вселенная.",
    4: "С тобой я чувствую себя дома."
  };

  detailText.textContent = texts[nr];
  detail.style.display = "block";
}

function showReminder() {
    toast.style.display = "block";
  
    setTimeout(() => {
      toast.style.display = "none";
      detail.style.display = "none";
    }, 2500);
  }
  
