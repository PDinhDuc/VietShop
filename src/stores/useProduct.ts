import { defineStore } from "pinia";
import type { Product } from "@/types/product";
import firebase from "@/api";
import { firebaseToArray } from '@/helpers/firebaseToArray';

export const useProductStore = defineStore("product", {
  state: () => ({
    products: [] as Product[],
  }),

  actions: {
    async fetchProductsByCategory(categoryId: string): Promise<Product[]> {
      try {
        const res = await firebase.get<Record<string, Omit<Product, 'id'>> | null>(`/products.json`);
        const data = res.data;

        const productArray = firebaseToArray<Product>(data);
        this.products = productArray.filter(p => p.categoryId === categoryId);

      } catch (err) {
        console.error("Lỗi lấy sản phẩm:", err);
        return [];
      }
    },

    async fetchAllProducts(){
      try {
        const res = await firebase.get<Record<string, Omit<Product, 'id'>> | null>(`/products.json`);
        const data = res.data;

        const productArray = firebaseToArray<Product>(data);
        this.products = productArray

      } catch (err) {
        console.error("Lỗi lấy sản phẩm:", err);
        return [];
      }
    },

    async addProduct(payload: Product){
      try{
        const res = await firebase.post('/products.json', payload)
        this.products.push({id: res.data.title, ...payload})
      }catch(err){
        console.log(err);
      }
    },
    async updateProduct(id:string, payload: Product){
      try{
        const res = await firebase.patch(`/products/${id}.json`,payload)
        console.log(res);
        
        const index = this.products.findIndex((pro:Product)=>pro.id === id)
        if(index !==-1){
          this.products[index] = {...this.products[index],...payload}
        }
      }catch(err){
        console.log(err);
      }
    },
    async deleteProduct(id: string | number) {
      try {
        await firebase.delete(`/products/${id}.json`)
        this.products = this.products.filter((pro:Product) => pro.id !== id)
      } catch (err: any) {
        console.log(err)
      }
    },
  },
});
