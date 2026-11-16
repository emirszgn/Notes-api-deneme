const validateNot = (req, res, next) => {
    const {baslik, icerik} = req.body;
    
    if (typeof baslik !== "string" || baslik.trim() === "") {
        return res.status(400).json({mesaj: 'Başlık zorunlu ve yazı olmalı.'});
    }

     if (typeof icerik !== "string" || icerik.trim() === "") {
        return res.status(400).json({mesaj: 'İçerik zorunlu ve yazı olmalı.'});
    }

    next();
}

module.exports = {validateNot};