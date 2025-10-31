document.getElementById("greetBtn").addEventListener("click", function() {
  const greeting = document.getElementById("greeting");
  const now = new Date();
  const hour = now.getHours();
  let message = "";

  if (hour < 12) message = "Good morning, Jesutofunmi! ☀️";
  else if (hour < 18) message = "Good afternoon, Jesutofunmi! 🌤️";
  else message = "Good evening, Jesutofunmi! 🌙";

  greeting.textContent = message;
});
