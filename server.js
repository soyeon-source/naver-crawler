const express = require("express");
const axios = require("axios");
const cheerio = require("cheerio");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.post("/extract", async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: "No URL provided" });

  try {
    const { data: html } = await axios.get(url, {
      headers: { "User-Agent": "Mozilla/5.0" },
    });
    const $ = cheerio.load(html);
    const result = {};

    $("th").each((_, el) => {
      const label = $(el).text().trim();
      const value = $(el).next("td").text().trim();
      if (label && value) result[label] = value;
    });

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch or parse data" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});