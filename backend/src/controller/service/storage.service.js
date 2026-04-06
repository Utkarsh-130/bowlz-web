const ImageKit = require('imagekit');

if (!process.env.IMAGEKIT_PUBLIC_KEY || !process.env.IMAGEKIT_PRIVATE_KEY || !process.env.IMAGEKIT_URL_ENDPOINT) {
    throw new Error("Missing ImageKit credentials in .env file. Please check your IMAGEKIT_PUBLIC_KEY, IMAGEKIT_PRIVATE_KEY, and IMAGEKIT_URL_ENDPOINT.");
}

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

async function uploadfile(file, fileName) {
    try {
        console.log("Calling ImageKit.upload with name:", fileName);
        const response = await imagekit.upload({
            file: file,
            fileName: fileName
        });
        
        if (!response.url) {
            console.warn("ImageKit response missing URL field. Full response:", response);
        }
        
        return response;
    } catch (error) {
        console.error("FULL IMAGEKIT ERROR:", JSON.stringify(error, null, 2));
        throw error;
    }
}

module.exports = { imagekit, uploadfile };