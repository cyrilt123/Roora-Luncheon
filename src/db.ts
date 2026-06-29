import path from "path";
import fs from "fs";
import { createRequire } from "module";

const require = createRequire(import.meta.url);

// We'll try to use better-sqlite3. If it fails due to binary compilation issues in the sandbox,
// we will transparently fall back to an elegant JSON-file-based persistent storage.
let useSqlite = false;
let db: any = null;

const JSON_FILE_PATH = path.resolve(process.cwd(), "rsvps.json");

try {
  // Dynamic import or standard require to prevent compile-time crashes if better-sqlite3 is missing binary
  const Database = require("better-sqlite3");
  const dbPath = path.resolve(process.cwd(), "database.db");
  db = new Database(dbPath);
  
  // Create table
  db.exec(`
    CREATE TABLE IF NOT EXISTS rsvps (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      is_attending INTEGER NOT NULL,
      timestamp TEXT NOT NULL
    )
  `);
  useSqlite = true;
  console.log("SQLite database initialized successfully at " + dbPath);
} catch (error) {
  console.warn("Could not initialize better-sqlite3. Falling back to JSON file storage at " + JSON_FILE_PATH, error);
}

export interface RsvpRow {
  firstName: string;
  lastName: string;
  email: string;
  isAttending: boolean;
  timestamp: string;
}

// Ensure the JSON file exists if we are in fallback mode
if (!useSqlite && !fs.existsSync(JSON_FILE_PATH)) {
  fs.writeFileSync(JSON_FILE_PATH, JSON.stringify([], null, 2), "utf-8");
}

export function saveRsvp(rsvp: RsvpRow): void {
  const emailLower = rsvp.email.trim().toLowerCase();
  
  if (useSqlite && db) {
    try {
      const stmt = db.prepare(`
        INSERT INTO rsvps (first_name, last_name, email, is_attending, timestamp)
        VALUES (?, ?, ?, ?, ?)
        ON CONFLICT(email) DO UPDATE SET
          first_name = excluded.first_name,
          last_name = excluded.last_name,
          is_attending = excluded.is_attending,
          timestamp = excluded.timestamp
      `);
      stmt.run(rsvp.firstName.trim(), rsvp.lastName.trim(), emailLower, rsvp.isAttending ? 1 : 0, rsvp.timestamp);
      return;
    } catch (e) {
      console.error("SQLite insert failed, trying JSON fallback...", e);
    }
  }

  // Fallback JSON-file-based storage
  try {
    const data = fs.readFileSync(JSON_FILE_PATH, "utf-8");
    const rsvps: RsvpRow[] = JSON.parse(data);
    
    // Check if duplicate email
    const index = rsvps.findIndex((r) => r.email.toLowerCase() === emailLower);
    const updatedRsvp = {
      ...rsvp,
      email: emailLower,
    };
    
    if (index !== -1) {
      rsvps[index] = updatedRsvp;
    } else {
      rsvps.push(updatedRsvp);
    }
    
    fs.writeFileSync(JSON_FILE_PATH, JSON.stringify(rsvps, null, 2), "utf-8");
    console.log(`Saved RSVP for ${rsvp.firstName} to JSON fallback database.`);
  } catch (error) {
    console.error("Failed to save RSVP to fallback storage", error);
    throw error;
  }
}

export function getRsvps(): RsvpRow[] {
  if (useSqlite && db) {
    try {
      const stmt = db.prepare("SELECT first_name as firstName, last_name as lastName, email, is_attending as isAttending, timestamp FROM rsvps ORDER BY id DESC");
      const rows = stmt.all();
      return rows.map((row: any) => ({
        firstName: row.firstName,
        lastName: row.lastName,
        email: row.email,
        isAttending: Boolean(row.isAttending),
        timestamp: row.timestamp,
      }));
    } catch (e) {
      console.error("SQLite query failed, falling back to JSON...", e);
    }
  }

  try {
    const data = fs.readFileSync(JSON_FILE_PATH, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Failed to read from JSON fallback database", error);
    return [];
  }
}
