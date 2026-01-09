import DashboardService from "../services/dashboard.service.js";

class DashboardController {

    async getTopCategories(req, res) {

        try{
            const data = await DashboardService.getTopCategoriesData();
        
            return res.status(200).json(data);
            
        } catch(error) {
            console.error("erro na controller", error)
            return res.status(500).json({error: "falha ao buscar indicadores"})
        }
    }
}

export default new DashboardController