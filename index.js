const express = require("express");

const app = express();

app.get("/", (_, res) => {
  res.send("Hello from GCP");
});

app.listen(4000, () => {
  console.log("App listen on 4000 Port");
});
