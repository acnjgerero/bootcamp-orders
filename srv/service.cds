using { bootcamp.orders as db } from '../db/schema';

service order {
    entity Customers  as projection on db.Customers;
    entity Orders     as projection on db.Orders;
    entity OrderItems as projection on db.OrderItems;

    // Module - 3
    action submitOrder(orderID : UUID) returns String;
    function totalItems(orderID : UUID) returns Integer;

}