const API_URL = "https://gaibackend-1w012g8d.back4.app/api.php";

document.getElementById("send").addEventListener("click", async () => {
  const prompt = document.getElementById("prompt").value.trim();
  if (!prompt) return;

  document.getElementById("output").textContent = "در حال پردازش...";
  document.getElementById("limit-msg").textContent = "";

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt })
    });

    const data = await res.json();

    if (data.error === "rate_limit") {
      document.getElementById("limit-msg").textContent =
        `لطفاً ${data.wait_hours} ساعت دیگر تلاش کنید.`;
      document.getElementById("output").textContent = "";
      return;
    }

    document.getElementById("output").textContent = data.code || "پاسخی دریافت نشد.";
  } catch (e) {
    document.getElementById("output").textContent = "خطا در ارتباط با سرور.";
  }
});
