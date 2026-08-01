import fs from 'fs';
import formidable from 'formidable';
import { supabaseServer } from './supabaseClient';

export const config = {
  api: {
    bodyParser: false
  }
};

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const form = formidable({ multiples: false });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: 'Form parse error' });

    try {
      const {
        customer_name = '',
        customer_phone = '',
        product = '',
        quantity = '1',
        total_price = '0.00',
        payment_method = 'cod',
        instructions = ''
      } = fields;

      let attachment_url = null;

      if (files && files.bbc_order_attachment) {
        const file = files.bbc_order_attachment;
        const data = fs.readFileSync(file.filepath);
        const ext = (file.originalFilename || file.newFilename || 'file').split('.').pop();
        const filename = `attachments/${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`;

        const { error: uploadError } = await supabaseServer.storage
          .from('attachments')
          .upload(filename, data, { upsert: true, contentType: file.mimetype || undefined });

        if (uploadError) {
          console.error('Supabase upload error', uploadError);
        } else {
          const { data: publicData } = supabaseServer.storage.from('attachments').getPublicUrl(filename);
          attachment_url = publicData?.publicUrl || null;
        }
      }

      const orderRow = {
        customer_name,
        customer_phone,
        product,
        quantity: parseInt(quantity || '1'),
        total_price: parseFloat(total_price || '0.00'),
        payment_method,
        status: 'Pending',
        attachment_url,
        instructions
      };

      const { data, error } = await supabaseServer.from('orders').insert([orderRow]).select().single();

      if (error) {
        console.error('Insert order error', error);
        return res.status(500).json({ success: false, error: error.message });
      }

      // If Paystack enabled and user chose card, we return a placeholder (you'll configure later)
      const paystackEnabled = (process.env.ENABLE_PAYSTACK === 'true') && process.env.PAYSTACK_SECRET_KEY;

      if (payment_method === 'card' && paystackEnabled) {
        // Here you would call Paystack to create a payment session. We'll return a placeholder so you can wire it later.
        return res.json({ success: true, order: data, payment: { provider: 'paystack', status: 'pending', note: 'Enable PAYSTACK_SECRET_KEY to create live payment sessions' } });
      }

      return res.json({ success: true, order: data });
    } catch (e) {
      console.error(e);
      return res.status(500).json({ success: false, error: e.message });
    }
  });
}
