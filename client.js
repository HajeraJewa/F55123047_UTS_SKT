import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";
import readline from "node:readline/promises";

async function main() {
  const packageDef = protoLoader.loadSync("calculator.proto");
  const grpcObject = grpc.loadPackageDefinition(packageDef).calculator;

  const client = new grpcObject.Calculator(
    "localhost:50051",
    grpc.credentials.createInsecure()
  );

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log("=== MENU ===");
  console.log("1. Persegi");
  console.log("2. Persegipanjang");
  console.log("3. Lingkaran");
  console.log("4. Segitiga");

  const option = await rl.question("Pilih method (1-4): ");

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

  rl.close();
}

main();
