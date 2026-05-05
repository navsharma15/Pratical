import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  user: {
    ref: 'User',
    required: true
  },
  products: [{
    product: {
      ref: 'Product',
      required: true
    },
    quantity: {
      type: Number,
      required: true
    }
  }],
  totalAmount: {
    type: Number,
    required: true
  }
});

export default mongoose.model('Order', orderSchema);