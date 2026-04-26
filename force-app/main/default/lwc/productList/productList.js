import { LightningElement, wire } from 'lwc';
import GET_PRODUCTS from '@salesforce/apex/ProductController.getProducts';
export default class ProductList extends LightningElement {
    products;
    error;
    @wire(GET_PRODUCTS)
    wiredProducts({data, error}) {
        if (data) {
            this.products = data;
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.products = undefined;
        }
    }
}