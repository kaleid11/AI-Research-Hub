import type { Express } from "express";
import { createServer, type Server } from "http";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/newsletter/subscribe", async (req, res) => {
    const { email } = req.body;

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return res.status(400).json({ error: "Valid email required" });
    }

    const apiKey = process.env.BEEHIIV_API_KEY;
    const pubId = process.env.BEEHIIV_PUBLICATION_ID;

    if (!apiKey || !pubId) {
      return res.status(500).json({ error: "Newsletter service not configured" });
    }

    try {
      const response = await fetch(
        `https://api.beehiiv.com/v2/publications/${pubId}/subscriptions`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            email,
            reactivate_existing: false,
            send_welcome_email: true,
            utm_source: "research-portal",
          }),
        }
      );

      if (!response.ok) {
        const errBody = await response.text();
        console.error("Beehiiv error:", response.status, errBody);
        return res.status(response.status).json({ error: "Subscription failed" });
      }

      const data = await response.json();
      return res.json({ success: true, id: data?.data?.id });
    } catch (err) {
      console.error("Newsletter subscription error:", err);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  return httpServer;
}
