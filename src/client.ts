import { credentials } from "@grpc/grpc-js";
import { GreeterClient } from "./gen/hello/v1/hello";

const target = "localhost:50051";
const name = process.argv[2] ?? "client name";

async function main() {
  const client = new GreeterClient(target, credentials.createInsecure());

  client.sayHello({ name }, (err, resp) => {
    if (err) {
      console.error("RPC error:", err.message);
      process.exit(1);
    }
    console.log("Server says:", resp.message);
  });
}

main();