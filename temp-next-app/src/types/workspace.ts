import { StaticImageData } from "next/image";

export type ProductCategory = "desk" | "chair" | "accessory";

export interface Product {
    id: string;
    name: string;
    category: ProductCategory;
    price: number;
    image: string | StaticImageData;
    description: string;
    isMultiple?: boolean;
}

export interface WorkspaceState {
    desk: Product | null;
    chair: Product | null;
    accessories: Product[];
}
