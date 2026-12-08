document.addEventListener("submit", async function (evt) {
  evt.preventDefault();

  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: document.querySelector("input[name=username]").value,
    }),
  };

  try {
    const response = await fetch("/api/login", options);

    if (!response.ok) throw new Error("Virhe kirjautumisessa!");

    const json = await response.json();
    console.log("result", json);

    if (json.success) {
      const username = document.querySelector("input[name=username]").value;
      localStorage.setItem("playerName", username);

      window.location.href = "index.html";
    }
  } catch (e) {
    console.log("error", e);
    alert("Kirjautuminen epäonnistui!");
  }
});