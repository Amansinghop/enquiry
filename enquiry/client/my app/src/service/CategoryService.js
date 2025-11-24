import axios from "axios";
const URL="http://localhost:8081/categories";
class CategoryService{
     GetCategories(){
        return axios.get(URL);
    }
    saveCategory(Category){
        return axios.post(URL,Category);
    }
    UpdateCategory(Category,id){
        return axios.put(`${URL}/id/${id}`,Category);
    }
    DeleteCategory(id){
        return axios.delete(`${URL}/id/${id}`);
    }
     GetCategoryById(id){
        return axios.get(`${URL}/id/${id}`);
    }


}
export default new CategoryService();