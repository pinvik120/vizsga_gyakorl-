import expres from "express";
import mysql from "mysql2";
import cors from "cors";

const app = expres();

app.use(express.json());
app.use(cors());

const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "naprendszer",
    port: 3307
});

app.get("/", (req, res) =>{
    res.status(200).json({
        message: "működik" 
    });
});

app.get("/bolygok", (req, res) => {
    const sql = `SELECT * FROM bolygok b INNER JOIN bolygo_tipusok bt ON b.tipus_id = bt.tipus_id`;

    pool.query(sql, (err, result) => {
        if (err){
            return res.status(500).json({error: "Adatbázis hiba történt"});
        }
        res.status(200).json(result);
    });
});

