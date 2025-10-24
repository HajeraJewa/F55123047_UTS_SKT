import express from "express";
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Halo dari Server!");
});

app.post("/geometry", (req, res) => {
  const { bentuk, parameter} = req.body;
  switch (option) {
    case "1": {
      const side = parseFloat(await rl.question("Masukkan sisi persegi: "));
      client.Square({ side }, (err, res) => {
        if (err) console.error(err);
        else console.log(`Luas: ${res.area}`);
      });
      break;
    }

    case "2": {
      const panjang = parseFloat(await rl.question("Masukkan panjang: "));
      const lebar = parseFloat(await rl.question("Masukkan lebar: "));
      client.Rectangle({ panjang, lebar }, (err, res) => {
        if (err) console.error(err);
        else console.log(`Luas: ${res.area}`);
      });
      break;
    }

    case "3": {
      const radius = parseFloat(await rl.question("Masukkan jari-jari: "));
      client.Circle({ radius }, (err, res) => {
        if (err) console.error(err);
        else
          console.log(
            `Luas: ${res.area.toFixed(
              2
            )}`
          );
      });
      break;
    }

    case "4": {
      const base = parseFloat(await rl.question("Masukkan alas: "));
      const tinggi = parseFloat(await rl.question("Masukkan tinggi: "));

      client.Triangle({ base, tinggi}, (err, res) => {
        if (err) console.error(err);
        else console.log(`Luas: ${res.area}`);
      });
      break;
    }

    default:
      console.log("Pilihan tidak valid");
  }
}
