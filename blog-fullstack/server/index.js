const express = require("express");
const cors = require("cors");
const pool = require("./db");
require("dotenv").config();
const app =express();
app.use(cors());
app.use(express.json());
app.get('/api/posts', async (req ,res)=>{
    const result = await pool.query("SELECT * FROM posts ORDER BY id DESC");
    res.json(result.rows);
});
app.get('/api/posts/:id',async (req ,res)=>{
    const { id } =req.params;
     const result = await pool.query("SELECT * FROM posts WHERE id =$1",[id]);
     res.json(result.rows[0]);
});
app.post('/api/posts',async (req ,res)=>{
    const{title , content}=req.body;

      const result = await pool.query("TNSERT INTO posts (title,content) VALUES ($1,$2) RETURNING *",
        [title,content]);
});  
app.put('/api/posts/:id', async (req ,res)=>{
     const{title , content}=req.body;
     const { id } =req.params;
      const result = await pool.query("UPDATE posts SET title = $1, content= $2 WHERE id = $3 RETURNING * ",
        [title, content, id ]);

         res.json(result.rows[0]);

});
app.delete('/api/posts/:id',async (req ,res)=>{
    const { id } =req.params;
    await pool.query("DELETE FROM posts WHERE id = $1" ,[id]);
    res.json ({message: "Post deleted"})
});

const PORT = process.env.PORT || 3000;

app.listen(PORT ,()=>{
    console.log("Server running on port" + PORT)
});