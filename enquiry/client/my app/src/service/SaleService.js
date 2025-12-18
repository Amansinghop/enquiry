import axios from "axios";

const URL="http://localhost:8081/sale";
class SaleService{
    ProcessSale(saleData){
       return  axios.post(URL,saleData);
    }
    
}
export default new SaleService();