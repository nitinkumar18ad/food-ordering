// db.js
const mongoose = require("mongoose");
// mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

const orderSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  items: String,
  createdAt: { type: Date, default: Date.now },
});

const Order = mongoose.model("Order", orderSchema);

module.exports.insertOrder = async (data) => {
  const order = new Order(data);
  await order.save();
};
