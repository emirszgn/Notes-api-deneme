const { json } = require('express');
const {readFile, writeFile} = require('../utils/file');

const getAll = (req, res) => {
    const notlar = readFile();
    res.json(notlar);
};

const getById = (req, res) => {
    const notlar = readFile();
    const id = req.params.id;
    const not = notlar.find((n) => n.id === Number(id));

    if (!not) {     
        return res.status(404).json({message: 'Not bulunamadı.'})
    }
    
    res.json(not);
};

const create = (req, res) => {
    const {baslik, icerik} = req.body;
    const notlar = readFile();
    const yeniId = notlar.length > 0 ? Math.max(...notlar.map((n) => n.id)) + 1 : 1;

    const yeniNot = {
        id: yeniId,
        baslik: baslik.trim(),
        icerik: icerik.trim(),
        tarih: new Date().toISOString()
    }

    notlar.push(yeniNot);
    writeFile(notlar);
    res.status(201).json({message: 'Yeni not oluşturuldu.'});
};   

const update = (req, res) => {
    const {baslik, icerik} = req.body;
    const id = Number(req.params.id);
    const notlar = readFile();
    const index = notlar.findIndex((n) => n.id === id);
    
    if (index === -1) {
        return res.status(404).json({mesaj: 'Not bulunamadı.'});
    }

    notlar[index] = {...notlar[index], baslik, icerik};
    writeFile(notlar);
    res.json({mesaj: 'Güncellenen not:', not: notlar[index]});
};

const remove = (req, res) => {
    const id = Number(req.params.id);
    const notlar = readFile();

    const index = notlar.findIndex((n) => n.id === id);
    
    if (index === -1) {
        return res.status(404).json({mesaj: 'Not bulunamadı.'});
    }

    const [silinen] = notlar.splice(index, 1);
    writeFile(notlar);
    res.json({mesaj: 'Not silindi', not: silinen})


};

module.exports = {getAll, getById, create, update, remove};