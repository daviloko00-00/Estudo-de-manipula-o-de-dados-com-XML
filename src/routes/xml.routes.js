import express from "express"
import xmlController from "../controllers/xml.controller.js";

const router = express.Router();

router.post('/produtos', xmlController.criarProduto);
router.get('/produtos', xmlController.listarTodos)
export default router;
