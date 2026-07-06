module.exports = (srv) => {
  const { Orders, OrderItems } = srv.entities;

  // Runs BEFORE an OrderItem is created or updated.
  // We use it to check that the data being saved makes sense.
  srv.before(["CREATE", "UPDATE"], OrderItems, (req) => {
    const product = req.data.product;
    const quantity = req.data.quantity;

    if (!product) {
      req.reject(400, "product is required");
    }

    if (!quantity || quantity <= 0) {
      req.reject(400, "quantity must be greater than 0");
    }
  });

  // Custom action: mark an order as submitted.
  srv.on("submitOrder", async (req) => {
    const orderID = req.data.orderID;

    if (!orderID) {
      req.reject(400, "orderID is required");
    }

    const order = await SELECT.one.from(Orders).where({ ID: orderID });

    if (!order) {
      req.reject(404, "Order not found");
    }

    return "Order submitted successfully";
  });

  // Custom function: count how many items are in an order.
  srv.on("totalItems", async (req) => {
    const orderID = req.data.orderID;

    if (!orderID) {
      req.reject(400, "orderID is required");
    }

    const items = await SELECT.from(OrderItems).where({ order_ID: orderID });

    let total = 0;
    for (const item of items) {
      total = total + item.quantity;
    }

    return total;
  });

  // Runs AFTER we read Orders.
  // We use it to sort each order's items from highest to lowest quantity.
  srv.after("READ", Orders, (orders) => {
    const list = Array.isArray(orders) ? orders : [orders];

    for (const order of list) {
      if (order && order.items) {
        order.items.sort((a, b) => b.quantity - a.quantity);
      }
    }
  });

  // Runs AFTER an OrderItem is created, updated, or deleted.
  // We use it to print a simple log message - useful for tracking changes.
  srv.after(["CREATE", "UPDATE", "DELETE"], OrderItems, (data, req) => {
    console.log("OrderItems changed:", req.event, data);
  });
};
