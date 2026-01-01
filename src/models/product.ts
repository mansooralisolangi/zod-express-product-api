// import { Schema, model, Document } from "mongoose";

// export interface IStudent extends Document {
//   name: string;
//   email: string;
//   age: number;
//  course: string;
// }

// const studentSchema = new Schema<IStudent>(
//   {
//     name: { type: String, required: true },
//     email: { type: String, required: true, unique: true },
//     age: { type: Number, required: true },
//     course: { type: String, required: true }
//   },
//   { timestamps: true }
// );

// export default model<IStudent>("Student", studentSchema);


import { Schema, model, Document } from "mongoose";

export interface IProduct extends Document {
  name: string;
  description?: string;
  price: number;
  category: string;
  tags?: string[];
  isDeleted?: boolean;
  deletedAt?: Date;
}

const productSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true },
    tags: { type: [String], default: [] },

    // Soft delete fields
    isDeleted: { type: Boolean, default: false },
    deletedAt: { type: Date },
  },
  { timestamps: true }
);

export default model<IProduct>("Product", productSchema);

