import axios from "axios";
 const URL="http://localhost:8081/products";
class ProductService{
    GetProduct(){
        return axios.get(URL);
    }
    SaveProduct(Product){
        return axios.post(URL,Product);
    }
    UpdateProduct(Product,id){
        return axios.put(`${URL}/id/${id}`,Product);
    }
    DeleteProduct(id){
        return axios.delete(`${URL}/id/${id}`);
    }
     GetProductById(id){
        return axios.get(`${URL}/id/${id}`);
    }
   

}
export default new ProductService();