import axios from "axios";
const URL = "http://localhost:8081/purchase";

class PurchaseService {
    processPurchase(purchaseData) {
        return axios.post(URL, purchaseData);
    }
}

export default new PurchaseService();