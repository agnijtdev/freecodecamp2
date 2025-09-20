require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const app = express();
const mongoose=require('mongoose');
// Basic Configuration
const port = process.env.PORT || 3000;

app.use(cors());

app.use('/public', express.static(`${process.cwd()}/public`));

app.get('/', function(req, res) {
  res.sendFile(process.cwd() + '/views/index.html');
});

// Your first API endpoint
let Url;
const MONGO=process.env.MONGO_URI;
mongoose.connect(MONGO)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.error("❌ MongoDB connection error:", err));
const shortUrl=new mongoose.Schema({
  ol:String,
  sl:Number

})
Url=mongoose.model("Url",shortUrl);

app.get('/api/hello', function(req, res) {
  res.json({ greeting: 'hello API' });
});

app.listen(port, function() {
  console.log(`Listening on port ${port}`);
});
const dns = require('dns');
app.use(bodyParser.urlencoded({extended:false}));
app.post('/api/shorturl',(req,res)=>{
  const inpurl=req.body.url;
  const url=new URL(inpurl);
  dns.lookup(url.hostname,(err)=>{
    if(err) return res.json({error: 'invalid url'});
      const short_url=Math.floor(Math.random()*10000);
    res.json({ original_url: inpurl, short_url: short_url });

 const urlDoc = new Url({ ol: inpurl, sl: short_url });
urlDoc.save()
  .then(() => console.log("✅ Saved URL"))
  .catch(err => console.error(err));


  })
  
  

})

app.get('/api/shorturl/:short_url', (req,res)=>{
  const surl = req.params.short_url;

  Url.findOne({ sl: surl })
    .then(data => {
      if (!data) return res.json({ error: 'invalid url' });
      res.redirect(data.ol);
    })
    .catch(err => res.json({ error: 'server error' }));
});
