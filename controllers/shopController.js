// controllers/shopController.js
import { updateOrderStatusBySession } from '../models/orderModel.js';

export async function successPage(req, res) {
    const stripe = req.app.get('stripe');
    const db = req.app.get('db');
    const { session_id } = req.query;
    if (!session_id) return res.redirect('/pakete');

    const session = await stripe.checkout.sessions.retrieve(session_id, { expand: ['payment_intent'] });
    // Status ggf. synchronisieren (falls Webhook später kommt)
    await updateOrderStatusBySession(db, session.id, session.payment_status, {
        payment_intent: session.payment_intent?.id,
        amount_total: session.amount_total,
        currency: session.currency,
        user_email: session.customer_details?.email,
        mode: session.mode
    });

    res.render('shop/success', { session });
}

export function cancelPage(req, res) {
    res.render('shop/cancel');
}

/**
 * Stripe Webhook: unbedingt raw body verwenden!
 */
export async function webhook(req, res) {
    const stripe = req.app.get('stripe');
    const db = req.app.get('db');
    const sig = req.headers['stripe-signature'];
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    let event;
    try {
        event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
    } catch (err) {
        console.error('Webhook signature verification failed:', err.message);
        return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    switch (event.type) {
        case 'checkout.session.completed': {
            const s = event.data.object;
            await updateOrderStatusBySession(db, s.id, 'paid', {
                payment_intent: s.payment_intent,
                amount_total: s.amount_total,
                currency: s.currency,
                user_email: s.customer_details?.email,
                mode: s.mode
            });
            break;
        }
        case 'checkout.session.expired': {
            const session = event.data.object;
            await updateOrderStatusBySession(db, session.id, 'expired');
            break;
        }
        case 'charge.refunded': {
            const charge = event.data.object;
            // Optional: hier könntest du per charge.payment_intent → session finden und Status "refunded" setzen
            break;
        }
        default:
            // andere Events bei Bedarf behandeln
            break;
    }

    res.json({ received: true });
}
