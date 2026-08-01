import formidable from 'formidable';
import fs from 'fs';
import { supabaseServer } from './supabaseClient';

export const config = { api: { bodyParser: false } };

export default async function handler(req, res) {
  if (req.method === 'GET') {
    // list workers
    try {
      const { data, error } = await supabaseServer.from('workers').select('*').order('created_at', { ascending: false });
      if (error) return res.status(500).json({ success: false, error: error.message });
      return res.json({ success: true, workers: data });
    } catch (e) {
      return res.status(500).json({ success: false, error: e.message });
    }
  }

  if (req.method === 'POST') {
    const form = formidable();
    form.parse(req, async (err, fields, files) => {
      if (err) return res.status(500).json({ success: false, error: 'Form parse error' });

      try {
        const { full_name, phone, email, username, password, ghana_card, account_type = 'staff', job_title } = fields;
        let ghana_card_url = null;
        let passport_url = null;

        if (files && files.ghana_card_file) {
          const f = files.ghana_card_file;
          const data = fs.readFileSync(f.filepath);
          const ext = (f.originalFilename || f.newFilename || 'file').split('.').pop();
          const filename = `workers/ghana_card_${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`;
          const { error: upErr } = await supabaseServer.storage.from('attachments').upload(filename, data, { upsert: true });
          if (!upErr) {
            const { data: pd } = supabaseServer.storage.from('attachments').getPublicUrl(filename);
            ghana_card_url = pd?.publicUrl || null;
          }
        }

        // passport_photo may be appended as blob
        if (files && files.passport_photo) {
          const f = files.passport_photo;
          const data = fs.readFileSync(f.filepath);
          const ext = (f.originalFilename || f.newFilename || 'jpg').split('.').pop();
          const filename = `workers/passport_${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`;
          const { error: upErr } = await supabaseServer.storage.from('attachments').upload(filename, data, { upsert: true });
          if (!upErr) {
            const { data: pd } = supabaseServer.storage.from('attachments').getPublicUrl(filename);
            passport_url = pd?.publicUrl || null;
          }
        }

        const worker = {
          name: full_name,
          username,
          phone,
          email,
          role: account_type,
          job_title,
          ghana_card,
          ghana_card_url,
          passport_url
        };

        const { data: ins, error } = await supabaseServer.from('workers').insert([worker]).select().single();
        if (error) return res.status(500).json({ success: false, error: error.message });
        return res.json({ success: true, worker: ins });
      } catch (e) {
        return res.status(500).json({ success: false, error: e.message });
      }
    });
    return;
  }

  return res.status(405).json({ success: false, error: 'Method not allowed' });
}
