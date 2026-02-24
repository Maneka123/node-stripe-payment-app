import Stripe from "stripe";
import dotenv from "dotenv";
dotenv.config({ path: "./.env" });
//dotenv.config();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res) {
    if (req.method !== "POST") return res.status(405).end("Method Not Allowed");

    try {
        // Create the payment intent
        const paymentIntent = await stripe.paymentIntents.create({
            amount: 1000, // Example amount ($10)
            currency: "usd",
            automatic_payment_methods: { enabled: true }, // Enable automatic payment methods
        });

        // Send back the clientSecret to the frontend
        res.status(200).json({ clientSecret: paymentIntent.client_secret });
    } catch (err) {
        console.error(err); // Log any errors
        res.status(500).json({ error: err.message });
    }
}