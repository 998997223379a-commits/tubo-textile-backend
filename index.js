require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');

const app = express();
app.use(cors());
app.use(express.json());

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

app.get('/', function(req, res) {
  res.json({ message: 'Tubo Textil API ishlayapti!' });
});

app.get('/api/workers', async function(req, res) {
  const { data, error } = await supabase.from('workers').select('*');
  if (error) return res.status(500).json({ error });
  res.json(data);
});

app.post('/api/workers', async function(req, res) {
  const { ism, telefon, smena } = req.body;
  const { data, error } = await supabase
    .from('workers').insert([{ ism, telefon, smena }]).select();
  if (error) return res.status(500).json({ error });
  res.json(data[0]);
});

app.get('/api/machines', async function(req, res) {
  const { data, error } = await supabase.from('machines').select('*');
  if (error) return res.status(500).json({ error });
  res.json(data);
});

app.post('/api/machines', async function(req, res) {
  const { nomi, turi } = req.body;
  const { data, error } = await supabase
    .from('machines').insert([{ nomi, turi }]).select();
  if (error) return res.status(500).json({ error });
  res.json(data[0]);
});

app.put('/api/machines/:id', async function(req, res) {
  const { holat } = req.body;
  const { data, error } = await supabase
    .from('machines').update({ holat }).eq('id', req.params.id).select();
  if (error) return res.status(500).json({ error });
  res.json(data[0]);
});

app.get('/api/orders', async function(req, res) {
  const { data, error } = await supabase.from('orders').select('*');
  if (error) return res.status(500).json({ error });
  res.json(data);
});

app.post('/api/orders', async function(req, res) {
  const { mijoz, model, rang, uzunlik, turi, miqdor_kilo, sana, muddat } = req.body;
  const { data, error } = await supabase
    .from('orders').insert([{ mijoz, model, rang, uzunlik, turi, miqdor_kilo, sana, muddat }]).select();
  if (error) return res.status(500).json({ error });
  res.json(data[0]);
});

app.put('/api/orders/:id', async function(req, res) {
  const { holat, stanok_id } = req.body;
  const { data, error } = await supabase
    .from('orders').update({ holat, stanok_id }).eq('id', req.params.id).select();
  if (error) return res.status(500).json({ error });
  res.json(data[0]);
});

app.get('/api/warehouse', async function(req, res) {
  const { data, error } = await supabase.from('warehouse').select('*');
  if (error) return res.status(500).json({ error });
  res.json(data);
});

app.post('/api/warehouse', async function(req, res) {
  const { nomi, miqdor, birlik } = req.body;
  const { data, error } = await supabase
    .from('warehouse').insert([{ nomi, miqdor, birlik }]).select();
  if (error) return res.status(500).json({ error });
  res.json(data[0]);
});

app.delete('/api/warehouse/:id', async function(req, res) {
  const { error } = await supabase
    .from('warehouse').delete().eq('id', req.params.id);
  if (error) return res.status(500).json({ error });
  res.json({ success: true });
});

app.get('/api/salary', async function(req, res) {
  const { data, error } = await supabase.from('salary').select('*');
  if (error) return res.status(500).json({ error });
  res.json(data);
});

app.post('/api/salary', async function(req, res) {
  const { ishchi_id, oy, jami_kilo, kpi, maosh } = req.body;
  const { data, error } = await supabase
    .from('salary').insert([{ ishchi_id, oy, jami_kilo, kpi, maosh }]).select();
  if (error) return res.status(500).json({ error });
  res.json(data[0]);
});

app.get('/api/attendance', async function(req, res) {
  const { data, error } = await supabase.from('attendance').select('*');
  if (error) return res.status(500).json({ error });
  res.json(data);
});app.post('/api/attendance', async function(req, res) {
  const { ishchi_id, stanok_id, sana, keldi_vaqt, ketdi_vaqt } = req.body;
  const { data, error } = await supabase
    .from('attendance').insert([{ ishchi_id, stanok_id, sana, keldi_vaqt, ketdi_vaqt }]).select();
  if (error) return res.status(500).json({ error });
  res.json(data[0]);
});

app.get('/api/production', async function(req, res) {
  const { data, error } = await supabase.from('production').select('*');
  if (error) return res.status(500).json({ error });
  res.json(data);
});

app.post('/api/production', async function(req, res) {
  const { ishchi_id, stanok_id, sana, kilo, mahsulot_turi } = req.body;
  const { data, error } = await supabase
    .from('production').insert([{ ishchi_id, stanok_id, sana, kilo, mahsulot_turi }]).select();
  if (error) return res.status(500).json({ error });
  res.json(data[0]);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, function() {
  console.log("Server " + PORT + " portda ishlayapti!");
});