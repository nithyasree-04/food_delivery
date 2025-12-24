const http = require("http");
const httpProxy = require("http-proxy");

const proxy = httpProxy.createProxyServer({});
const targets = ["http://localhost:3000"];
let index = 0;

http.createServer((req, res) => {
    const target = targets[index % targets.length];
    index++;
    proxy.web(req, res, { target });
}).listen(8080);

console.log("Load Balancer running on port 8080");
