import { Router } from 'express'
import SelecaoController from './app/controllers/SelecaoController.js'

const router = Router()

// Rotas
router.get('/selecoes', SelecaoController.index)         // <-- Lista seleções
router.get('/selecoes/:id', SelecaoController.show)      // <-- Lista seleções por id
router.post('/selecoes', SelecaoController.store)        // <-- Cria seleção
router.put('/selecoes/:id', SelecaoController.update)    // <-- Atualiza seleção
router.delete('/selecoes/:id', SelecaoController.delete) // <-- Deleta seleção

export default router