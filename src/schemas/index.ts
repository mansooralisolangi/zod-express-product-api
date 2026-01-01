import { z } from "zod";

export const ProductBodySchema = z.object({
  name: z
    .string()
    .min(3, "Name must be at least 3 characters long"),

  description: z
    .string()
    .min(10, "Description must be at least 10 characters")
    .optional(), 

  price: z
    .number()
    .positive("Price must be greater than zero"),

  category: z
    .string()
    .min(2, "Category is required"),

  tags: z
    .array(z.string().min(1, "Tag cannot be empty"))
    .optional(),
});

export const ProductParamSchema = z.object({
  id: z
    .string()
    .regex(/^[0-9a-fA-F]{24}$/, "Invalid product ID format"),
});


/* Product Update Validation */
export const ProductUpdateSchema = z.object({
  name: z.string().min(3).optional(),
  description: z.string().min(10).optional(),
  price: z.number().positive().optional(),
  category: z.string().min(2).optional(),
  tags: z.array(z.string().min(1)).optional(),
});
