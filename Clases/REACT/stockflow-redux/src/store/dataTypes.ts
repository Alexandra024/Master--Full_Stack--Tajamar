export const PRODUCTS = 'products' as const;
export const SUPPLIERS = 'suppliers' as const;

export type DataType = typeof PRODUCTS | typeof SUPPLIERS;
