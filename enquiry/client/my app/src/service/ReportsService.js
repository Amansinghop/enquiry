import axios from "axios";
const URL="http://localhost:8081/reports"
class ReportsService{
    getInentorySummery(){
        return axios.get(`${URL}/inventory-summery`);
    }
     getStockMovementSummery(){
        return axios.get(`${URL}/stockmovement-summary`);
    }


}
export default new ReportsService();