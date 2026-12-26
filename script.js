// 8 Feb 2027, 00:00 PKT = 7 Feb 2027, 19:00 UTC
const target = Date.UTC(2027, 1, 7, 19, 0, 0);
const fmt = new Intl.NumberFormat("ur-PK");
const messages = {
  months: "ماشاءاللہ! رمضان کے مہینے کی تیاری پیار اور خوشی سے کریں 🌙",
  days: "ہر گزرتا دن ہمیں رمضان کے قریب لا رہا ہے۔ دل کو خوشیوں سے سجائیں 🌸",
  weeks: "رمضان کی آمد قریب ہے، دعاؤں اور امیدوں کے پھول کھلنے دیں 🌼",
  hours: "رمضان کی خوش آمدید کی تیاری جاری رکھیں ✨",
  minutes: "ہر لمحہ رمضان کے استقبال کو اور قریب لا رہا ہے 💛",
};
function update() {
  const diff = target - Date.now();
  if (diff <= 0) {
    document.getElementById("countdown").classList.add("hide");
    document.getElementById("message").classList.remove("hide");
    return;
  }
  const totalHours = Math.floor(diff / 3600000),
    totalDays = Math.floor(diff / 86400000),
    totalMinutes = Math.floor(diff / 60000);
  document.getElementById("months").textContent = fmt.format(
    Math.floor(totalDays / 30.4375),
  );
  document.getElementById("days").textContent = fmt.format(totalDays);
  document.getElementById("weeks").textContent = fmt.format(
    Math.floor(totalDays / 7),
  );
  document.getElementById("hours").textContent = fmt.format(totalHours);
  document.getElementById("minutes").textContent = fmt.format(totalMinutes);
}
function flowerRain() {
  const flowers = ["🌸", "🌼", "🌺", "💮"];
  for (let i = 0; i < 26; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.textContent = flowers[Math.floor(Math.random() * flowers.length)];
    petal.style.left = `${Math.random() * 100}vw`;
    petal.style.setProperty("--duration", `${2.5 + Math.random() * 2.5}s`);
    petal.style.setProperty("--drift", `${Math.random() * 180 - 90}px`);
    petal.style.setProperty("--spin", `${Math.random() * 720 - 360}deg`);
    petal.style.fontSize = `${18 + Math.random() * 18}px`;
    document.body.appendChild(petal);
    setTimeout(() => petal.remove(), 5200);
  }
}
document.querySelectorAll(".card").forEach((card) =>
  card.addEventListener("click", () => {
    const welcome = document.getElementById("welcome");
    welcome.textContent = messages[card.dataset.unit];
    welcome.classList.remove("hide");
    flowerRain();
  }),
);
update();
setInterval(update, 1000);
