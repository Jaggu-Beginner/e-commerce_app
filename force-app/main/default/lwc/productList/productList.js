import { LightningElement, wire } from 'lwc';
import GET_PRODUCTS from '@salesforce/apex/ProductController.getProducts';

export default class ProductList extends LightningElement {

    //  Data
    products;
    filteredProducts = [];
    error;

    //  Category Filter
    selectedCategory = 'All';
    categoryOptions = [];

    //  Sorting
    sortBy = '';
    sortOptions = [
        { label: 'Price: Low to High', value: 'priceAsc' },
        { label: 'Price: High to Low', value: 'priceDesc' },
        { label: 'Name: A to Z', value: 'nameAsc' }
    ];

    //  Search
    searchKey = '';

    //  Wire Apex
    @wire(GET_PRODUCTS)
    wiredProducts({ data, error }) {
        console.log('WIRE CALLED');

        if (data) {
            console.log('DATA RECEIVED');
            console.log(JSON.stringify(data));

            this.products = data;

            //  Create category options dynamically
            const categories = [...new Set(data.map(prod => prod.Category_c__c))];
            console.log('categories: ', categories);

            this.categoryOptions = [
                { label: 'All', value: 'All' },
                ...categories.map(cat => ({ label: cat, value: cat }))
            ];

            // Apply filters AFTER data is ready
            this.applyFilters();

            this.error = undefined;

        } else if (error) {
            console.log('ERROR:', error);
            this.error = error;
            this.products = undefined;
        }
    }

    //  Category Change
    handleCategoryChange(event) {
        this.selectedCategory = event.detail.value;
        this.applyFilters();
    }

    //  Sort Change
    handleSortChange(event) {
        this.sortBy = event.detail.value;
        this.applyFilters();
    }

    //  Search Change
    handleSearch(event) {
        this.searchKey = event.target.value.toLowerCase();
        this.applyFilters();
    }

    //  Main Filter Logic (SAFE + CLEAN)
    applyFilters() {

        //  Prevent crash
        if (!this.products) {
            return;
        }

        let data = [...this.products];

        //  Search
        if (this.searchKey) {
            data = data.filter(prod =>
                prod.Name && prod.Name.toLowerCase().includes(this.searchKey)
            );
        }

        // Category
        if (this.selectedCategory !== 'All') {
            data = data.filter(prod =>
                prod.Category_c__c === this.selectedCategory
            );
        }

        //  Sorting
        if (this.sortBy === 'priceAsc') {
            data.sort((a, b) => (a.Price__c || 0) - (b.Price__c || 0));
        }
        else if (this.sortBy === 'priceDesc') {
            data.sort((a, b) => (b.Price__c || 0) - (a.Price__c || 0));
        }
        else if (this.sortBy === 'nameAsc') {
            data.sort((a, b) =>
                (a.Name || '').localeCompare(b.Name || '')
            );
        }

        // Final result
        this.filteredProducts = data;
    }
}