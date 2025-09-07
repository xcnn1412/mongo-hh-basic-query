db.pizzaOrders.find(
  {
    quantity : { $lt:5 }
  },
  {
    credit_card_type : "mastercard"
  }
)