import express from "express";
import path from "path";
import { saveRsvp, getRsvps } from "./src/db.ts";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());

  // API endpoints FIRST
  app.post("/api/rsvp", (req, res) => {
    try {
      const { firstName, lastName, email, isAttending, timestamp } = req.body;
      
      if (!firstName || !lastName || !email) {
        return res.status(400).json({ error: "First name, last name, and email are required." });
      }

      saveRsvp({
        firstName,
        lastName,
        email,
        isAttending: Boolean(isAttending),
        timestamp: timestamp || new Date().toISOString(),
      });

      console.log(`RSVP successfully saved for: ${firstName} ${lastName} (${isAttending ? "Attending" : "Declined"})`);
      return res.json({ success: true, message: "RSVP registered successfully!" });
    } catch (e: any) {
      console.error("Error saving RSVP:", e);
      return res.status(500).json({ error: e.message || "Failed to register RSVP." });
    }
  });

  app.get("/api/rsvps", (req, res) => {
    try {
      const list = getRsvps();
      return res.json({ rsvps: list });
    } catch (e: any) {
      console.error("Error getting RSVPs:", e);
      return res.status(500).json({ error: "Failed to load RSVPs." });
    }
  });

  // Handle frontend assets & routing (Vite Middleware in Dev, static folder in Prod)
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Vite development server middleware...");
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Setting up production static file serving...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
