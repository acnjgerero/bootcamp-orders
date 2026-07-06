namespace bootcamp.orders;


entity Customers {
    key ID  : UUID;
    name    : String(100);
}

entity Orders {
    key ID        : UUID;
    customer      : Association to Customers;
    createdAt     : DateTime;
    items         : Composition of many OrderItems on items.order = $self;
}

entity OrderItems {
  key ID        : UUID;
  order         : Association to Orders;
  product       : String;
  quantity      : Integer;
}