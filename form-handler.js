// Login lomake lähetys
document.addEventListener("submit", async function (evt) {
  evt.preventDefault();

  // luodaan olio data, johon lisätään käyttäjän lomakkeelle syöttämät tiedot ja jonka HTTP-metodiksi asetetaan POST
  const form = {
    body: JSON.stringify({
      name: document.querySelector("input[name=username]").value,
    }),
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
  };
  //datan lähetys
  try {
    const response = await fetch("/", data); //lähetetään data palvelimelle
    if (!response.ok) throw new Error("Virhe!"); // jos palvelin vastaa virhetilakoodilla, heitetään virhe
    const json = await response.json(); // muunnetaan ladattu JSON-teksti JavaScript-olioksi / -taulukoksi
    console.log("result", json); // tulostetaan tulos konsoliin
  } catch (e) {
    console.log("error", e);
  }
});
