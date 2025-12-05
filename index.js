const express = require('express');
const app = express();
const port = 3003; // misalnya pakai port 3003 biar beda dengan vendor lain

// --- DATA DUMMY VENDOR C ---
// Sesuai soal: Nested Object, harga terpisah dengan pajak
const products = [
    {
        "id": 501,   // Number
        "details": {
            "name": "Nasi Tempong",
            "category": "Food"
        },
        "pricing": {
            "base_price": 20000,
            "tax": 2000
        },
        "stock": 50  // Number
    },
    {
        "id": 502,
        "details": {
            "name": "Rujak Soto",
            "category": "Food"
        },
        "pricing": {
            "base_price": 15000,
            "tax": 1500
        },
        "stock": 30
    },
    {
        "id": 503,
        "details": {
            "name": "Es Degan",
            "category": "Drink"
        },
        "pricing": {
            "base_price": 8000,
            "tax": 800
        },
        "stock": 100
    }
];

// --- ENDPOINT API ---
// Ini yang nanti diakses oleh Mahasiswa 4 (Integrator)
app.get('/api/resto', (req, res) => {
    res.json(products);
});

// Jalankan Server
app.listen(port, () => {
    console.log(`Server Vendor C (Resto & Kuliner) jalan di http://localhost:${port}/api/resto`);
});
