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
  outArg || path.join("backups", "open4cs-full-db-backup.ejson")
);

await mongoose.connect(uri);
const db = mongoose.connection.db;
const { EJSON } = mongoose.mongo.BSON;

try {
  const collectionInfos = await db.listCollections().toArray();
  const collectionNames = collectionInfos
    .map((c) => c.name)
    .filter((name) => !name.startsWith("system."))
    .sort();

  const collections = {};
  const indexes = {};
  const counts = {};
  let totalDocuments = 0;

  for (const name of collectionNames) {
    const col = db.collection(name);
    const docs = await col.find({}).toArray();
    const rawIndexes = await col.indexes();
    const customIndexes = rawIndexes
      .filter((idx) => idx.name !== "_id_")
      .map(({ key, name: indexName, unique, sparse, expireAfterSeconds }) => {
        const spec = { key, name: indexName };
        if (unique) spec.unique = true;
        if (sparse) spec.sparse = true;
        if (typeof expireAfterSeconds === "number") {
          spec.expireAfterSeconds = expireAfterSeconds;
        }
        return spec;
      });

    collections[name] = docs;
    indexes[name] = customIndexes;
    counts[name] = docs.length;
    totalDocuments += docs.length;
  }

  const payload = {
    format: "open4cs-ejson-v1",
    exportedAt: new Date(),
    databaseName: db.databaseName,
    counts,
    totalDocuments,
    indexes,
    collections,
  };

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, EJSON.stringify(payload, { relaxed: false, indent: 2 }), "utf8");

  console.log(`Exported ${collectionNames.length} collections (${totalDocuments} documents) -> ${outPath}`);
  for (const name of collectionNames) {
    console.log(`  - ${name}: ${counts[name]} docs (${indexes[name].length} custom indexes)`);
  }
} finally {
  await mongoose.disconnect();
}
