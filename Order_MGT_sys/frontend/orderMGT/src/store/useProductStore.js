import { useState, useCallback } from "react";

// ─── Default Electronics Categories ─────────────────────────────────────────
const DEFAULT_CATEGORIES = [
    { id: "CAT-001", name: "Mobiles",       description: "Smartphones and mobile phones",           status: "Active", image: null, createdAt: new Date("2024-01-01").toISOString() },
    { id: "CAT-002", name: "Laptops",       description: "Notebooks and laptop computers",           status: "Active", image: null, createdAt: new Date("2024-01-01").toISOString() },
    { id: "CAT-003", name: "Tablets",       description: "Tablet devices and iPads",                 status: "Active", image: null, createdAt: new Date("2024-01-01").toISOString() },
    { id: "CAT-004", name: "Smart Watches", description: "Wearable smartwatch devices",              status: "Active", image: null, createdAt: new Date("2024-01-01").toISOString() },
    { id: "CAT-005", name: "Headphones",    description: "Wired and wireless headphones",            status: "Active", image: null, createdAt: new Date("2024-01-01").toISOString() },
    { id: "CAT-006", name: "Speakers",      description: "Bluetooth and wired speakers",             status: "Active", image: null, createdAt: new Date("2024-01-01").toISOString() },
    { id: "CAT-007", name: "Keyboards",     description: "Mechanical and membrane keyboards",        status: "Active", image: null, createdAt: new Date("2024-01-02").toISOString() },
    { id: "CAT-008", name: "Mouse",         description: "Wired and wireless computer mice",         status: "Active", image: null, createdAt: new Date("2024-01-02").toISOString() },
    { id: "CAT-009", name: "Cameras",       description: "Digital cameras and accessories",          status: "Active", image: null, createdAt: new Date("2024-01-02").toISOString() },
    { id: "CAT-010", name: "Chargers",      description: "Fast chargers and power adapters",         status: "Active", image: null, createdAt: new Date("2024-01-02").toISOString() },
    { id: "CAT-011", name: "Accessories",   description: "Electronics accessories and peripherals",  status: "Active", image: null, createdAt: new Date("2024-01-03").toISOString() },
];

// ─── Default Sample Products ─────────────────────────────────────────────────
const DEFAULT_PRODUCTS = [
    {
        id: "PRD-001", name: "Samsung Galaxy S24", category: "Mobiles", brand: "Samsung",
        modelNumber: "SM-S921B", sku: "SAM-S24-BLK", originalPrice: 899, sellingPrice: 799,
        discount: 11, stock: 45, lowStockLimit: 10, warranty: "1 Year",
        description: "Latest Samsung flagship with AI features.", status: "Active",
        image: null, createdAt: new Date("2024-03-01").toISOString(), updatedAt: new Date("2024-03-01").toISOString()
    },
    {
        id: "PRD-002", name: "Apple MacBook Pro 14\"", category: "Laptops", brand: "Apple",
        modelNumber: "MKGP3LL/A", sku: "APL-MBP14-SLV", originalPrice: 1999, sellingPrice: 1849,
        discount: 8, stock: 12, lowStockLimit: 5, warranty: "1 Year",
        description: "M3 Pro chip with 18-hour battery life.", status: "Active",
        image: null, createdAt: new Date("2024-03-05").toISOString(), updatedAt: new Date("2024-03-05").toISOString()
    },
    {
        id: "PRD-003", name: "iPad Air 5th Gen", category: "Tablets", brand: "Apple",
        modelNumber: "MM9D3LL/A", sku: "APL-IPAD-AIR5", originalPrice: 599, sellingPrice: 549,
        discount: 8, stock: 3, lowStockLimit: 5, warranty: "1 Year",
        description: "Powerful M1 chip in a sleek tablet design.", status: "Active",
        image: null, createdAt: new Date("2024-03-10").toISOString(), updatedAt: new Date("2024-03-10").toISOString()
    },
    {
        id: "PRD-004", name: "Apple Watch Ultra 2", category: "Smart Watches", brand: "Apple",
        modelNumber: "MQDY3LL/A", sku: "APL-WU2-TIT", originalPrice: 799, sellingPrice: 749,
        discount: 6, stock: 0, lowStockLimit: 5, warranty: "1 Year",
        description: "Adventure-ready smartwatch with titanium case.", status: "Active",
        image: null, createdAt: new Date("2024-03-12").toISOString(), updatedAt: new Date("2024-03-12").toISOString()
    },
    {
        id: "PRD-005", name: "Sony WH-1000XM5", category: "Headphones", brand: "Sony",
        modelNumber: "WH1000XM5/B", sku: "SNY-WH1000XM5", originalPrice: 399, sellingPrice: 329,
        discount: 18, stock: 28, lowStockLimit: 8, warranty: "1 Year",
        description: "Industry-leading noise cancelling headphones.", status: "Active",
        image: null, createdAt: new Date("2024-03-15").toISOString(), updatedAt: new Date("2024-03-15").toISOString()
    },
    {
        id: "PRD-006", name: "JBL Charge 5", category: "Speakers", brand: "JBL",
        modelNumber: "JBLCHARGE5BLKAM", sku: "JBL-CHG5-BLK", originalPrice: 179, sellingPrice: 149,
        discount: 17, stock: 2, lowStockLimit: 5, warranty: "1 Year",
        description: "Portable waterproof speaker with power bank.", status: "Active",
        image: null, createdAt: new Date("2024-03-18").toISOString(), updatedAt: new Date("2024-03-18").toISOString()
    },
];

// ─── localStorage helpers ────────────────────────────────────────────────────
const LS_KEY_CATS = "orderhub_categories";
const LS_KEY_PRODS = "orderhub_products";

function loadCategories() {
    try {
        const raw = localStorage.getItem(LS_KEY_CATS);
        return raw ? JSON.parse(raw) : DEFAULT_CATEGORIES;
    } catch { return DEFAULT_CATEGORIES; }
}

function loadProducts() {
    try {
        const raw = localStorage.getItem(LS_KEY_PRODS);
        return raw ? JSON.parse(raw) : DEFAULT_PRODUCTS;
    } catch { return DEFAULT_PRODUCTS; }
}

function saveCategories(cats) {
    localStorage.setItem(LS_KEY_CATS, JSON.stringify(cats));
}

function saveProducts(prods) {
    localStorage.setItem(LS_KEY_PRODS, JSON.stringify(prods));
}

function genId(prefix) {
    return `${prefix}-${Date.now().toString(36).toUpperCase()}`;
}

// ─── Custom Hook ─────────────────────────────────────────────────────────────
export function useProductStore() {
    const [categories, setCategories] = useState(loadCategories);
    const [products, setProducts] = useState(loadProducts);

    // ── Category CRUD ────────────────────────────────────────────────────────
    const addCategory = useCallback((data) => {
        const newCat = {
            ...data,
            id: genId("CAT"),
            createdAt: new Date().toISOString(),
        };
        setCategories(prev => {
            const next = [...prev, newCat];
            saveCategories(next);
            return next;
        });
        return newCat;
    }, []);

    const updateCategory = useCallback((id, data) => {
        setCategories(prev => {
            const next = prev.map(c => c.id === id ? { ...c, ...data } : c);
            saveCategories(next);
            return next;
        });
    }, []);

    const deleteCategory = useCallback((id) => {
        setCategories(prev => {
            const next = prev.filter(c => c.id !== id);
            saveCategories(next);
            return next;
        });
    }, []);

    // ── Product CRUD ─────────────────────────────────────────────────────────
    const addProduct = useCallback((data) => {
        const newProd = {
            ...data,
            id: genId("PRD"),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        setProducts(prev => {
            const next = [...prev, newProd];
            saveProducts(next);
            return next;
        });
        return newProd;
    }, []);

    const updateProduct = useCallback((id, data) => {
        setProducts(prev => {
            const next = prev.map(p =>
                p.id === id ? { ...p, ...data, updatedAt: new Date().toISOString() } : p
            );
            saveProducts(next);
            return next;
        });
    }, []);

    const deleteProduct = useCallback((id) => {
        setProducts(prev => {
            const next = prev.filter(p => p.id !== id);
            saveProducts(next);
            return next;
        });
    }, []);

    const updateStock = useCallback((id, action, quantity, reason) => {
        setProducts(prev => {
            const next = prev.map(p => {
                if (p.id !== id) return p;
                let newStock = p.stock;
                if (action === "add") newStock = p.stock + quantity;
                else if (action === "remove") newStock = Math.max(0, p.stock - quantity);
                else if (action === "set") newStock = Math.max(0, quantity);
                return { ...p, stock: newStock, updatedAt: new Date().toISOString(), lastStockReason: reason };
            });
            saveProducts(next);
            return next;
        });
    }, []);

    // ── Derived helpers ──────────────────────────────────────────────────────
    const getStockStatus = (product) => {
        if (product.stock === 0) return "Out of Stock";
        if (product.stock <= product.lowStockLimit) return "Low Stock";
        return "In Stock";
    };

    const getProductsCountForCategory = (catName) =>
        products.filter(p => p.category === catName).length;

    return {
        categories,
        products,
        addCategory, updateCategory, deleteCategory,
        addProduct, updateProduct, deleteProduct, updateStock,
        getStockStatus, getProductsCountForCategory,
    };
}
