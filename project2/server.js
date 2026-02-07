"use strict";

const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

const sanitize = (text = "") =>
  String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.post("/subscribe", (req, res) => {
  const params = req.body || {};
  const listItems = Object.keys(params)
    .map((name) => {
      const safeName = sanitize(name);
      const safeVal = sanitize(params[name]);
      return `<li><span class="name">${safeName}</span>: <span class="value">${safeVal}</span></li>`;
    })
    .join("\n");

  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8"/>
      <meta name="viewport" content="width=device-width, initial-scale=1"/>
      <title>Form sent via POST</title>
    </head>
    <body>
      <h1>Subscription Confirmed</h1>
      <p>Sent data via POST:</p>
      <ul class="params">
        ${listItems}
      </ul>
      <p><a href="/">Return to site</a></p>
    </body>
    </html>
  `);
});

app.get("/subscribe", (req, res) => {
  const params = req.query || {};
  const listItems = Object.keys(params)
    .map((name) => {
      const safeName = sanitize(name);
      const safeVal = sanitize(params[name]);
      return `<li><span class="name">${safeName}</span>: <span class="value">${safeVal}</span></li>`;
    })
    .join("\n");

  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8"/>
      <meta name="viewport" content="width=device-width, initial-scale=1"/>
      <title>Form sent via GET</title>
    </head>
    <body>
      <h1>Subscription Confirmed</h1>
      <p>Sent data via GET:</p>
      <ul class="params">
        ${listItems}
      </ul>
      <p><a href="/">Return to site</a></p>
    </body>
    </html>
  `);
});

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));

