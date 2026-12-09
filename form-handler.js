
//Kuuntelee, milloin sivulla lähetetään mikä tahansa lomake (submit). 
// Kun nappia painetaan, tämä funktio käynnistyy automaattisesti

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


  //lähettää tiedot flask-serveriin ja jää odottamaan palvelimen vastausta
  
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
    // jos kirjautumisessa ilmenee virhe, ohjelma palauttaa virheviestin.
  } catch (e) {
    console.log("error", e);
    alert("Kirjautuminen epäonnistui!");
  }
});