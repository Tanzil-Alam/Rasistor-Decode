  const colorMap = {
      0: "black", 1: "brown", 2: "red", 3: "orange", 4: "yellow",
      5: "green", 6: "blue", 7: "violet", 8: "gray", 9: "white",
      10: "brown", 100: "red", 1000: "orange", 10000: "yellow",
      100000: "green", 1000000: "blue",
      "5": "gold", "10": "silver"
    };

    function updateColors() {
      let d1 = document.getElementById("band1").value;
      let d2 = document.getElementById("band2").value;
      let mul = document.getElementById("band3").value;
      let tol = document.getElementById("band4").value;

      document.getElementById("b1").style.background = colorMap[d1];
      document.getElementById("b2").style.background = colorMap[d2];
      document.getElementById("b3").style.background = colorMap[mul];
      document.getElementById("b4").style.background = tol === "5" ? "gold" : "silver";
    }

    function formatOhms(val) {
      if (val >= 1000000) return (val / 1000000).toFixed(2) + " MΩ";
      if (val >= 1000) return (val / 1000).toFixed(2) + " kΩ";
      return val.toFixed(2) + " Ω";
    }

    function decode() {
      let resText = document.getElementById("result");
      resText.innerText = "Decoding...";

      setTimeout(() => {
        let d1 = Number(document.getElementById("band1").value);
        let d2 = Number(document.getElementById("band2").value);
        let mul = Number(document.getElementById("band3").value);
        let tol = Number(document.getElementById("band4").value);

        let value = (d1 * 10 + d2) * mul;
        let diff = value * (tol / 100);
        let min = value - diff;
        let max = value + diff;

        resText.innerHTML =
          "<strong>" + formatOhms(value) + " ±" + tol + "%</strong><br>" +
          "Min: " + formatOhms(min) + " | Max: " + formatOhms(max);
      }, 600);
    }

    updateColors();