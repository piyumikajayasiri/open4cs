import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config({ path: ".env.local" });
dotenv.config();

const uri =
  process.argv.find((a) => a.startsWith("--uri="))?.slice(6) ||
  process.env.MONGODB_URI;

if (!uri) {
  console.error("Error: MONGODB_URI is missing (.env.local or --uri=...)");
  process.exit(1);
}

const { ObjectId, Decimal128 } = mongoose.mongo.BSON;

function normalizeScalar(value) {
  if (value === null || value === undefined) return "";
  if (value instanceof ObjectId) return value.toHexString();
  if (value instanceof Date) return value.toISOString();
  if (value instanceof Decimal128) return value.toString();
  if (Buffer.isBuffer(value)) return value.toString("base64");
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

function isPlainObject(value) {
  return (
    value !== null &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    !(value instanceof ObjectId) &&
    !(value instanceof Date) &&
    !(value instanceof Decimal128) &&
    !Buffer.isBuffer(value)
  );
}

function flattenDoc(obj, prefix = "", out = {}) {
  for (const [key, value] of Object.entries(obj)) {
    const colKey = prefix ? `${prefix}.${key}` : key;
    if (isPlainObject(value)) {
      const entries = Object.entries(value);
      if (entries.length === 0) {
        out[colKey] = "{}";
      } else {
        flattenDoc(value, colKey, out);
      }
    } else if (Array.isArray(value)) {
      out[colKey] = JSON.stringify(
        value.map((item) =>
          item instanceof ObjectId
            ? item.toHexString()
            : item instanceof Date
            ? item.toISOString()
            : item
        )
      );
    } else {
      out[colKey] = normalizeScalar(value);
    }
  }
  return out;
}

function escapeCsvCell(value) {
  const str = value === null || value === undefined ? "" : String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function buildCsv(headers, rows) {
  const lines = [headers.map(escapeCsvCell).join(",")];
  for (const row of rows) {
    lines.push(headers.map((h) => escapeCsvCell(row[h] ?? "")).join(","));
  }
  return lines.join("\n") + "\n";
}

function summarizeDoc(collectionName, doc) {
  switch (collectionName) {
    case "users":
      return `${doc.name || ""} <${doc.email || ""}> (${doc.role || ""}/${doc.category || ""})`;
    case "gemstones":
      return `${doc.variety || ""} ${doc.caratWeight ?? ""}ct (${doc.naturalStatus || ""})`;
    case "evaluations":
      return `status=${doc.status || ""} score=${doc.result?.overall4C?.score ?? ""}`;
    case "referencegemstones":
      return `${doc.variety || ""} ${doc.caratWeight ?? ""}ct ${doc.marketSource || ""}`;
    default:
      return doc.name || doc.label || doc.version || doc.ruleName || doc.variety || "";
  }
}

await mongoose.connect(uri);
const db = mongoose.connection.db;

try {
  const collectionInfos = await db.listCollections().toArray();
  const collectionNames = collectionInfos
    .map((c) => c.name)
    .filter((name) => !name.startsWith("system."))
    .sort();

  const backupsDir = path.resolve("backups");
  const csvDir = path.join(backupsDir, "csv");
  fs.mkdirSync(csvDir, { recursive: true });

  const combinedRows = [];

  for (const name of collectionNames) {
    const docs = await db.collection(name).find({}).toArray();
    const flatRows = docs.map((doc) => flattenDoc(doc));

    const headerSet = new Set();
    for (const r of flatRows) {
      for (const k of Object.keys(r)) {
        headerSet.add(k);
      }
    }
    // Keep _id first when present
    const headers = Array.from(headerSet).sort((a, b) => {
      if (a === "_id") return -1;
      if (b === "_id") return 1;
      return a.localeCompare(b);
    });

    const perColPath = path.join(csvDir, `${name}.csv`);
    if (headers.length === 0) {
      fs.writeFileSync(perColPath, "_empty_collection\n", "utf8");
    } else {
      fs.writeFileSync(perColPath, buildCsv(headers, flatRows), "utf8");
    }

    for (const doc of docs) {
      combinedRows.push({
        collection: name,
        _id: normalizeScalar(doc._id),
        createdAt: doc.createdAt instanceof Date ? doc.createdAt.toISOString() : "",
        updatedAt: doc.updatedAt instanceof Date ? doc.updatedAt.toISOString() : "",
        summary: summarizeDoc(name, doc),
        document_json: JSON.stringify(doc),
      });
    }

    console.log(`CSV exported ${name}: ${docs.length} rows -> ${perColPath}`);
  }

  const combinedPath = path.join(backupsDir, "open4cs-full-db.csv");
  fs.writeFileSync(
    combinedPath,
    buildCsv(
      ["collection", "_id", "createdAt", "updatedAt", "summary", "document_json"],
      combinedRows
    ),
    "utf8"
  );

  console.log(`\nSingle full-DB CSV ready: ${combinedPath} (${combinedRows.length} data rows)`);
} finally {
  await mongoose.disconnect();
}
