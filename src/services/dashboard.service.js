import DashboardRepository from "../repositories/dashboard.repository.js";

class DashboardService {

    async getTopCategoriesData() {
        const data = await DashboardRepository.getTopCategories();
        
        if (!data || data.length === 0) {
            throw new Error("Nenhum dado de venda encontrado.");
        }

        return data;
    }
}

export default new DashboardService();
