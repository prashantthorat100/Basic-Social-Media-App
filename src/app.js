const express = require('express');
const multer = require('multer')
const uploadFile = require("./services/storage.services")

const app = express();
app.use(express.json());
app.use(express.urlencoded({extended: true}))

const upload = multer({storage:multer.memoryStorage()})

app.post('/create-post',upload.single("image") ,async(req,res)=>{
    console.log(req.body);
    console.log(req.file);
    const result = await uploadFile(req.file.buffer)
    console.log(result);
    

    res.status(200).json({
        message: "Data received",
        data : req.body
    })
})

app.get('/',(req,res)=>{
    res.send("Home page")
})


module.exports = app;