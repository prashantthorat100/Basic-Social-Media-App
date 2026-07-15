const {Imagekit} = require('@imagekit/nodejs')


const imagekit = new Imagekit({
    privateKey : "private_GbCQkEEInqMvZF4v2OJWoMLmQyg="
})


async function uploadFile(buffer){
    console.log(buffer);
    
    const result = await imagekit.files.upload({
        file : buffer,
        fileName : "image.jpg"
    })

    return result;
}



module.exports = uploadFile;