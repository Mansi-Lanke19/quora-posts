const express = require("express");
const app = express();
const port = 3000;
const path = require("path");
const { v4: uuidv4 } = require('uuid');
const methodOverride = require("method-override");

app.use(express.urlencoded({extended: true}));
app.use(methodOverride('_method'));

app.set("views engine","ejs");
app.set("views", path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));

let posts = [
    {
        id: uuidv4(),
        username: "apanacollege",
        content: "I love coding!",
    },
    {
        id: uuidv4(),
        username: "mansilanke",
        content: "Every impossible is just waitaing for your efforts!",
    },
    {
        id: uuidv4(),
        username: "sanskrutijanjirkar",
        content: "Hard work is important to achieve success.",
    },
];

app.get("/posts",(req,res) => {    // to get data for all posts
    res.render("index.ejs",{posts});
});

app.get("/posts/new",(req,res) => {   
    res.render("new.ejs");
});

app.post("/posts",(req,res) => {
    let id = uuidv4();   
    let {username,content} = req.body;
    posts.push({id,username,content});
    res.redirect("/posts");
});

app.get("/posts/:id",(req,res) => {    // to get data for all posts
    let {id} = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("show.ejs",{post});
    res.redirect("/posts");
});

app.patch("/posts/:id",(req,res) => {
    let {id} = req.params;
    let newContent = req.body.content;
    let post = posts.find((p) => id === p.id);
    post.content = newContent;
    console.log(post);
    res.redirect("/posts");
});

app.get("/posts/:id/edit",(req,res) => {   
   let {id} = req.params;
   let post = posts.find((p) => id === p.id);
   res.render("edit.ejs",{post});
});

app.delete("/posts/:id",(req,res) => {
    let {id} = req.params;
    posts = posts.filter((p) => id !== p.id);
    res.redirect("/posts");
});

app.listen(port, () => {
    console.log(`listening to port: ${port}`);
});
