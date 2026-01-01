import { Request, Response } from "express";
import Product from "../models/product";
import {
  ProductBodySchema,
  ProductParamSchema,
  ProductUpdateSchema,
} from "../schemas";

// create product here 
export const createproduct = async (req: Request, res: Response) => {
  try {
    const { success, error, data } = ProductBodySchema.safeParse(req.body);

    if (!success) {
      return res.status(400).json({
        success: false,
        message: "error while parsing schema " + error.issues[0].message,
      });
    }

    const product = new Product(data);
    await product.save();

    return res.status(201).json({
      success: true,
      product,
      message: "Product created successfully",
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// export const getProducts = async (req: Request, res: Response) => {
//   try {
//     const products = await Product.find();

//     return res.status(200).json({
//       success: true,
//       products,
//     });
//   } catch (error: any) {
//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };


export const getProducts = async (_req: Request, res: Response) => {
  try {
    const products = await Product.find();

    return res.status(200).json({
      success: true,
      products,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// get data by id here
export const getProductById = async (req: Request, res: Response) => {
  try {
    const { success, error, data } = ProductParamSchema.safeParse(req.params);

    if (!success) {
      return res.status(400).json({
        success: false,
        message: error.issues[0].message,
      });
    }

    const product = await Product.findById(data.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      product,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// update here code
export const updateProduct = async (req: Request, res: Response) => {
  try {
    const paramResult = ProductParamSchema.safeParse(req.params);
    if (!paramResult.success) {
      return res.status(400).json({
        success: false,
        message: paramResult.error.issues[0].message,
      });
    }

    const bodyResult = ProductUpdateSchema.safeParse(req.body);
    if (!bodyResult.success) {
      return res.status(400).json({
        success: false,
        message: bodyResult.error.issues[0].message,
      });
    }

    const product = await Product.findByIdAndUpdate(
      paramResult.data.id,
      bodyResult.data,
      { new: true }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      product,
      message: "Product updated successfully",
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// delete data code 
// export const deleteProduct = async (req: Request, res: Response) => {
//   try {
//     const { success, error, data } = ProductParamSchema.safeParse(req.params);

//     if (!success) {
//       return res.status(400).json({
//         success: false,
//         message: error.issues[0].message,
//       });
//     }

//     const product = await Product.findByIdAndDelete(data.id);

//     if (!product) {
//       return res.status(404).json({
//         success: false,
//         message: "Product not found",
//       });
//     }

//     return res.status(200).json({
//       success: true,
//       message: "Product deleted successfully",
//     });
//   } catch (error: any) {
//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const { success, error, data } = ProductParamSchema.safeParse(req.params);

    if (!success) {
      return res.status(400).json({
        success: false,
        message: error.issues[0].message,
      });
    }

    const product = await Product.findById(data.id);

    if (!product || product.isDeleted) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    // Soft delete
    product.isDeleted = true;
    product.deletedAt = new Date();
    await product.save();

    return res.status(200).json({
      success: true,
      message: "Product soft deleted successfully",
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
