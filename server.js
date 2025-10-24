import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";

const packageDef = protoLoader.loadSync("calculator.proto");
const grpcObject = grpc.loadPackageDefinition(packageDef).calculator;

// ===== Implementasi Fungsi RPC =====
function persegi(call, callback) {
  const { side } = call.request;
  callback(null, { result: side });
}

function persegipanjang(call, callback) {
  const { panjang, lebar } = call.request;
  callback(null, { result: panjang * lebar});
}

function lingkaran(call, callback) {
  const { n, jarijari } = call.request;
  callback(null, { result: n * jarijari * jarijari});
}

function segitiga(call, callback) {
  const { alas, tinggi} = call.request;
  callback(null, { result: 0.5 / alas * tinggi});
}


// ===== Membuat Server gRPC =====
const server = new grpc.Server();
server.addService(grpcObject.Calculator.service, {
  Persegi: persegi,
  Persegipanjang: persegipanjang,
  Lingkaran: lingkaran,
  Segitiga: segitiga
});

server.bindAsync(
  "0.0.0.0:50051",
  grpc.ServerCredentials.createInsecure(),
  () => {
    console.log("gRPC server running on port 50051");
    server.start();
  }
);
