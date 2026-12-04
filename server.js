const express = require("express");
const client = require("prom-client");

const app = express();

client.collectDefaultMetrics();

const requests = new client.Counter({
    name: "app_http_requests_total",
    help: "Total application requests"
});

const version = process.env.APP_VERSION || "1.0";

app.get("/", (req, res) => {
    requests.inc();
    res.send(`<h1>DevOps Mini Project- Updated Version</h1>
    <p>Application Running Successfully</p>
    <p>Version: ${version}</p>`);
});

app.get("/health", (req, res) => {
    res.json({status: "UP", version});
});

app.get("/metrics", async (req, res) => {
    res.set("Content-Type", client.register.contentType);
    res.end(await client.register.metrics());
});

app.listen(3000, "0.0.0.0");
