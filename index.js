const express = require("express");
const app = express();
const engine = require("ejs-mate");
const path = require("path");
const axios = require("axios");

app.engine("ejs", engine);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname,'/public')));

app.get("/", async (req, res) => {
  res.render("landingPage");
});

app.post("/url", async (req, res) => {
  try {
    let { longUrl } = req.body;
    const response = await axios.get(
      `https://tinyurl.com/api-create.php?url=${longUrl}`
    );
    const shortUrl = response.data;
    res.render("urlPage", { longUrl, shortUrl });
  } catch (error) {
    res.render('error.ejs')
    
  }
});
app.get('/history',(req,res)=>{
  res.render('history');
})
app.get('/about',(req,res)=>{
  res.render('about');
})
const PORT = 3000;
app.listen(PORT, () => {
  console.log("App started");
});
