// زر الترحيب: يعرض رسالة ترحيب داخل الصفحة
const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeMsg = document.getElementById("welcomeMsg");

welcomeBtn.addEventListener("click", function () {
  welcomeMsg.textContent = "أهلاً بك في صفحتي! أتمنى أن تستفيد من التقرير عن جافا سكريبت.";
});

// زر تغيير لون الخلفية: يبدّل بين لونين
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("warm");
});

// زر إظهار/إخفاء قسم النصائح
const toggleBtn = document.getElementById("toggleBtn");
const tipsSection = document.getElementById("tipsSection");

toggleBtn.addEventListener("click", function () {
  const isHidden = tipsSection.classList.toggle("hidden");
  toggleBtn.textContent = isHidden ? "إظهار قسم النصائح" : "إخفاء قسم النصائح";
});
