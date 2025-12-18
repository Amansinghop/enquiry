import axios from "axios";
const URL = "http://localhost:8081/inventory";

class InventoryService {
    getInventory() {
        return axios.get(URL);
    }
    
    getInventoryById(id) {
        return axios.get(`${URL}/id/${id}`);
    }
    
    getInventoryByProductId(id) {
        return axios.get(`${URL}/productid/${id}`);
    }
    
    updateInventory(id, data) {
        return axios.put(`${URL}/id/${id}`, data);
    }
    
    deleteInventory(id) {
        return axios.delete(`${URL}/id/${id}`);
    }
    
    createInventory(data) {
        return axios.post(URL, data);
    }
}

export default new InventoryService();