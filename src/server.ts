import { Server, ServerCredentials } from '@grpc/grpc-js';
import { 
  GreeterService,
  GreeterServer,
  HelloReply
} from './gen/hello/v1/hello';

const PORT = 50051;

const greeterImpl: GreeterServer = {
    sayHello: (call, callback) => {
        const name = call.request.name || 'World';
        const reply: HelloReply = { message: `Hello, ${name}!` };
        callback(null, reply);
    }
}

function main() {
    const server = new Server();
    server.addService(GreeterService, greeterImpl);
    server.bindAsync(
        `0.0.0.0:${PORT}`,
        ServerCredentials.createInsecure(),
        (err, boundPort) => {
        if (err) {
            console.error("bind error:", err);
            process.exit(1);
        }
        console.log(`gRPC server listening on ${boundPort}`);
        server.start();
        }
    );
}

main();