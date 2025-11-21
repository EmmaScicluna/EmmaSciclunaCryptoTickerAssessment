const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();
const PORT = 3000;

app.use(cors());

async function fetchTickers(retries = 2) {
  const response = await fetch("https://api.wazirx.com/sapi/v1/tickers/24hr");

  if (response.status === 429 && retries > 0) {
    console.log("Rate limited, retrying...");
    await new Promise(r => setTimeout(r, 1000)); 
    return fetchTickers(retries - 1);
  }

  if (!response.ok) {
    throw new Error("Network response not ok");
  }

  return response.json();
}

app.get("/api/tickers", async (req, res) => {
  try {
    const data = await fetchTickers();
    res.json(data);
  } catch (error) {
    console.error("Error fetching tickers:", error.message);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => console.log(`Backend proxy running on http://localhost:${PORT}`));
