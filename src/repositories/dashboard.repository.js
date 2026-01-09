import db from "../config/db.js";

class DashboardRepository {

    async getTopCategories(){
        const querySQL = `
            SELECT 
                p.product_category_name AS categoria,
                COUNT(i.order_id) AS total_vendas,
                SUM(i.price) AS receita_total
            FROM 
                order_items i
            JOIN 
                products p ON i.product_id = p.product_id
            WHERE 
                p.product_category_name IS NOT NULL
            GROUP BY 
                p.product_category_name
            ORDER BY 
                receita_total DESC
            LIMIT 5;
        `
        const result = await db.query(querySQL);
        return result.rows;
    }
}

export default new DashboardRepository();

