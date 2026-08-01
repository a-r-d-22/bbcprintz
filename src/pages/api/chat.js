import { supabaseServer } from './supabaseClient';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ success: false, error: 'Method not allowed' });

  const { order_id, sender = 'worker', message = '' } = req.body || {};
  if (!order_id || !message) return res.status(400).json({ success: false, error: 'order_id and message required' });

  try {
    const { data, error } = await supabaseServer.from('messages').insert([{ order_id, sender, message }]).select().single();
    if (error) return res.status(500).json({ success: false, error: error.message });
    return res.json({ success: true, message: data });
  } catch (e) {
    return res.status(500).json({ success: false, error: e.message });
  }
}
