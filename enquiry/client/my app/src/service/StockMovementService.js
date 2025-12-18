import axios from "axios";
const URL = "http://localhost:8081/stockmovement";

class StockMovementService {
    getStockMovements() {
        return axios.get(URL);
    }
    
    getStockMovementByProductId(id) {
        return axios.get(`${URL}/productid/${id}`);
    }
}

export default new StockMovementService();