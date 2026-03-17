export default async function handler(req, res) {
  try {
    const url = "https://yandex.com/maps/org/llc_eliteroof/76184876539/reviews/";

    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });

    const html = await response.text();

    const reviews = [];

    const matches = html.match(/"text":"(.*?)"/g) || [];

    matches.slice(0,5).forEach(m => {
      const text = m.replace(/"text":"|"/g, "");
      reviews.push({
        name: "Клиент",
        text: text,
        rating: 5,
        date: ""
      });
    });

    res.status(200).json({
      rating: 5,
      total: reviews.length,
      reviews
    });

  } catch (e) {
    res.status(500).json({ error: "Ошибка" });
  }
}
