import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();
const uri = process.env.MONGO_URI;

export default async function handler(req, res) {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    const db = client.db("stripe-demo");
    const collection = db.collection("payments");

    const lastPayment = await collection.find().sort({ createdAt: -1 }).limit(1).toArray();

    if (!lastPayment.length) return res.json({ status: "none" });

    const event = lastPayment[0].event;
    let status = "other";

    if (event.type === "payment_intent.succeeded") status = "succeeded";
    else if (event.type === "payment_intent.payment_failed") status = "failed";
    else status = "processing";

    res.json({ status });
  } catch (err) {
    res.status(500).json({ status: "error" });
  } finally {
    await client.close();
  }
}