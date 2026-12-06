import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config({ path: ".env.local" });
dotenv.config();

const args = process.argv.slice(2);
const uri =
  args.find((a) => a.startsWith("--uri="))?.slice(6) ||
  process.env.MONGODB_URI;
const fileArg = args.find((a) => a.startsWith("--file="))?.slice(7);
const replace = args.includes("--replace");
const dryRun = args.includes("--dry-run");

const inputPath = path.resolve(
  fileArg || path.join("backups", "open4cs-full-db-backup.ejson")
);

if (!fs.existsSync(inputPath)) {
  console.error(`Error: Backup file not found at ${inputPath}`);
  process.exit(1);
}

const { EJSON } = mongoose.mongo.BSON;
const raw = fs.readFileSync(inputPath, "utf8");
const payload = EJSON.parse(raw);

if (!payload || payload.format !== "open4cs-ejson-v1" || !payload.collections) {
  console.error("Error: Invalid Open 4Cs EJSON backup file format.");
  process.exit(1);
}

const collectionNames = Object.keys(payload.collections);

if (dryRun) {
  let docsTotal = 0;
  console.log(`Dry run OK for ${inputPath}`);
  console.log(`Source DB: ${payload.databaseName} | Exported At: ${payload.exportedAt}`);
  for (const name of collectionNames) {
    const docs = payload.collections[name] || [];
    docsTotal += docs.length;
    console.log(`  - ${name}: ${docs.length} docs`);
  }
  console.log(`Total validated collections: ${collectionNames.length}, total documents: ${docsTotal}`);
  process.exit(0);
}

if (!uri) {
  console.error("Error: MONGODB_URI is missing (.env.local or --uri=...)");
  process.exit(1);
}

await mongoose.connect(uri);
const db = mongoose.connection.db;

try {
  // Safety check before touching target DB
  if (!replace) {
    const existingNonEmpty = [];
    for (const name of collectionNames) {
      const count = await db.collection(name).countDocuments();
      if (count > 0) existingNonEmpty.push(`${name} (${count})`);
    }
    if (existingNonEmpty.length > 0) {
      console.error(
        `Refusing to overwrite non-empty collections without --replace: ${existingNonEmpty.join(", ")}`
      );
      console.error("Re-run with --replace to cleanly replace all target collections.");
      process.exit(1);
    }
  }

  let restoredTotal = 0;
  for (const name of collectionNames) {
    const docs = payload.collections[name] || [];
    const customIndexes = payload.indexes?.[name] || [];
    const col = db.collection(name);

    await col.deleteMany({});
    if (docs.length > 0) {
      await col.insertMany(docs, { ordered: true });
      restoredTotal += docs.length;
    }

    for (const idx of customIndexes) {
      const { key, name: indexName, unique, sparse, expireAfterSeconds } = idx;
      const options = {};
      if (indexName) options.name = indexName;
      if (unique) options.unique = true;
      if (sparse) options.sparse = true;
      if (typeof expireAfterSeconds === "number") {
        options.expireAfterSeconds = expireAfterSeconds;
      }
      await col.createIndex(key, options);
    }

    console.log(`Restored ${name}: ${docs.length} docs (${customIndexes.length} indexes)`);
  }

  console.log(
    `\nFull restore complete to ${db.databaseName}: ${collectionNames.length} collections, ${restoredTotal} documents.`
  );
} finally {
  await mongoose.disconnect();
}
