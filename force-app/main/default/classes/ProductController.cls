public with sharing class ProductController {
	@AuraEnabled(cacheable=true)
    public static List<Store_Product__c> getProducts(){
        return [SELECT Id, Name, Price__c,Description__c, Stock_Quantity__c, Image_URL__c, 	Category_c__c
                FROM Store_Product__c];
    }
}