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

const outArg = process.argv.find((a) => a.startsWith("--out="))?.slice(6);
const outPath = path.resolve(
  outArg || path.join("backups", "reference-gemstones-bulk-import.json")
);

await mongoose.connect(uri);
const db = mongoose.connection.db;

try {
  const docs = await db
    .collection("referencegemstones")
    .find({})
    .sort({ referenceId: 1 })
    .toArray();

  const cleaned = docs.map((doc) => {
    const { _id, __v, ...rest } = doc;
    void _id;
    void __v;
    return rest;
  });

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(cleaned), "utf8");

  const stats = fs.statSync(outPath);
  console.log(
    `Exported ${cleaned.length} reference gemstones -> ${outPath} (${(stats.size / (1024 * 1024)).toFixed(2)} MB)`
  );
} finally {
  await mongoose.disconnect();
}
