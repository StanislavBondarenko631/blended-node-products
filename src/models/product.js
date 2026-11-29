import { Schema, model } from 'mongoose';

const schema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },

    price: {
      type: Number,
      required: true,
    },
    category: {
      type: String,
      enum: ['books', 'electronics', 'clothing', 'other'],
      required: true,
      default: 'other',
    },

    description: {
      type: String,
      required: false,
    },
  },
  { timestamps: true, versionKey: false },
);

export const Product = model('Product', schema);
