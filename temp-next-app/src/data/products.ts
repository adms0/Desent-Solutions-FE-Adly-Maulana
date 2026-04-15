import { Product } from "@/types/workspace";

import deskStanding from "@/assets/products/desk-standing.jpg";
import deskLShaped from "@/assets/products/desk-l-shaped.jpg";
import deskCompact from "@/assets/products/desk-compact.jpg";
import chairErgonomic from "@/assets/products/chair-ergonomic.jpg";
import chairExecutive from "@/assets/products/chair-executive.jpg";
import chairMinimal from "@/assets/products/chair-minimal.jpg";
import monitor27 from "@/assets/products/monitor-27.jpg";
import monitor34 from "@/assets/products/monitor-34.jpg";
import lampDesk from "@/assets/products/lamp-desk.jpg";
import plantMonstera from "@/assets/products/plant-monstera.jpg";
import keyboardMouse from "@/assets/products/keyboard-mouse.jpg";
import headphones from "@/assets/products/headphones.jpg";
import laptopStand from "@/assets/products/laptop-stand.jpg";

export const desks: Product[] = [
    {
        id: "desk-standing",
        name: "Standing Desk",
        category: "desk",
        price: 12,
        image: deskStanding,
        description: "Adjustable height wooden standing desk. Perfect for alternating between sitting and standing.",
    },
    {
        id: "desk-l-shaped",
        name: "L-Shaped Desk",
        category: "desk",
        price: 18,
        image: deskLShaped,
        description: "Spacious L-shaped walnut desk with cable management. Ideal for multi-monitor setups.",
    },
    {
        id: "desk-compact",
        name: "Compact Desk",
        category: "desk",
        price: 8,
        image: deskCompact,
        description: "Minimalist birch writing desk. Great for focused work in smaller spaces.",
    },
];

export const chairs: Product[] = [
    {
        id: "chair-ergonomic",
        name: "Ergonomic Mesh Chair",
        category: "chair",
        price: 10,
        image: chairErgonomic,
        description: "Full mesh high-back chair with lumbar support, headrest, and adjustable armrests.",
    },
    {
        id: "chair-executive",
        name: "Executive Leather Chair",
        category: "chair",
        price: 15,
        image: chairExecutive,
        description: "Premium brown leather executive chair with plush padding and wooden armrests.",
    },
    {
        id: "chair-minimal",
        name: "Minimal Task Chair",
        category: "chair",
        price: 6,
        image: chairMinimal,
        description: "Clean white mesh task chair. Lightweight and modern for everyday use.",
    },
];

export const accessories: Product[] = [
    {
        id: "monitor-27",
        name: '27" 4K Monitor',
        category: "accessory",
        price: 12,
        image: monitor27,
        description: "27-inch 4K display with ultra-thin bezels. Crystal clear for coding and design.",
        isMultiple: true,
    },
    {
        id: "monitor-34",
        name: '34" Ultrawide Monitor',
        category: "accessory",
        price: 24,
        image: monitor34,
        description: "34-inch curved ultrawide monitor. Immersive for multitasking and gaming.",
        isMultiple: true,
    },
    {
        id: "lamp-desk",
        name: "Desk Lamp",
        category: "accessory",
        price: 3,
        image: lampDesk,
        description: "Adjustable matte black desk lamp with LED lighting.",
    },
    {
        id: "plant-monstera",
        name: "Monstera Plant",
        category: "accessory",
        price: 2,
        image: plantMonstera,
        description: "Tropical monstera in a white ceramic pot. Bring Bali vibes to your desk.",
    },
    {
        id: "keyboard-mouse",
        name: "Keyboard & Mouse",
        category: "accessory",
        price: 5,
        image: keyboardMouse,
        description: "Wireless mechanical keyboard and mouse combo in clean white.",
    },
    {
        id: "headphones",
        name: "Noise-Cancelling Headphones",
        category: "accessory",
        price: 8,
        image: headphones,
        description: "Premium over-ear headphones with active noise cancellation.",
    },
    {
        id: "laptop-stand",
        name: "Laptop Stand",
        category: "accessory",
        price: 4,
        image: laptopStand,
        description: "Adjustable aluminum laptop stand for better ergonomics.",
    },
];

export const allProducts = [...desks, ...chairs, ...accessories];
