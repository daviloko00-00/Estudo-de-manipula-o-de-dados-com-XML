import pool from "../config/db.js";

const xmlModel= {
    insert: async (produto) => {
        const sql = "INSERT INTO produtos (nome, preco, quantidade) VALUES (?, ?, ?)";
        const values = [produto.nome, produto.preco, produto.quantidade];
        const [rows] = await pool.execute(sql, values);
        return rows;
    },
    select_all : async () => {
        const sql = "SELECT * FROM produtos";
        const [rows] = await pool.execute(sql);
        return [rows];
    },
    select_by_id : async (params) => {
        const sql = "SELECT * FROM produtos where "
        
    }
};

export default xmlModel;