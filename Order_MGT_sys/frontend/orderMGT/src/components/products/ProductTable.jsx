import React, { useState } from "react";
import {
    Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead,
    TableRow, TablePagination, Typography, Chip, IconButton, Tooltip,
    Avatar, TextField, InputAdornment, FormControl, InputLabel, Select,
    MenuItem, Button, Stack
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import InventoryIcon from "@mui/icons-material/Inventory";
import RefreshIcon from "@mui/icons-material/Refresh";
import AddIcon from "@mui/icons-material/Add";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import InboxIcon from "@mui/icons-material/Inbox";

const tableHeadSx = { fontWeight: 800, color: "#94a3b8", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px" };
const glassPaper = { borderRadius: 3.5, backgroundColor: "rgba(15,23,42,0.68)", backdropFilter: "blur(16px) saturate(180%)", border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 8px 32px rgba(0,0,0,0.37)" };

function stockStatusChip(status) {
    const configs = {
        "In Stock":    { bg: "rgba(16,185,129,0.12)",  color: "#10b981", border: "rgba(16,185,129,0.3)" },
        "Low Stock":   { bg: "rgba(245,158,11,0.12)",  color: "#f59e0b", border: "rgba(245,158,11,0.3)" },
        "Out of Stock":{ bg: "rgba(239,68,68,0.12)",   color: "#f87171", border: "rgba(239,68,68,0.3)" },
    };
    const cfg = configs[status] || configs["In Stock"];
    return <Chip label={status} size="small" sx={{ fontWeight: 700, fontSize: "0.72rem", borderRadius: 1.5, backgroundColor: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}` }} />;
}

function productStatusChip(status) {
    return <Chip label={status} size="small" sx={{
        fontWeight: 700, fontSize: "0.72rem", borderRadius: 1.5,
        backgroundColor: status === "Active" ? "rgba(99,102,241,0.12)" : "rgba(100,116,139,0.12)",
        color: status === "Active" ? "#818cf8" : "#94a3b8",
        border: `1px solid ${status === "Active" ? "rgba(99,102,241,0.3)" : "rgba(100,116,139,0.3)"}`,
    }} />;
}

export default function ProductTable({ products, categories, getStockStatus, onAdd, onView, onEdit, onDelete, onUpdateStock, onRefresh }) {
    const [search, setSearch] = useState("");
    const [catFilter, setCatFilter] = useState("All");
    const [brandFilter, setBrandFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");
    const [stockFilter, setStockFilter] = useState("All");
    const [sortBy, setSortBy] = useState("newest");
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const brands = [...new Set(products.map(p => p.brand))].filter(Boolean);

    const filtered = products.filter(p => {
        const q = search.toLowerCase();
        const matchSearch = !search || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q);
        const matchCat = catFilter === "All" || p.category === catFilter;
        const matchBrand = brandFilter === "All" || p.brand === brandFilter;
        const matchStatus = statusFilter === "All" || p.status === statusFilter;
        const stockSt = getStockStatus(p);
        const matchStock = stockFilter === "All" || stockSt === stockFilter;
        return matchSearch && matchCat && matchBrand && matchStatus && matchStock;
    }).sort((a, b) => {
        if (sortBy === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
        if (sortBy === "price-asc") return a.sellingPrice - b.sellingPrice;
        if (sortBy === "price-desc") return b.sellingPrice - a.sellingPrice;
        return 0;
    });

    const paginated = filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

    return (
        <Paper elevation={0} sx={glassPaper}>
            {/* Toolbar */}
            <Box sx={{ p: 2.5, display: "flex", flexWrap: "wrap", gap: 1.5, alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                <TextField
                    size="small" placeholder="Search by name, ID, brand, SKU..."
                    value={search} onChange={e => { setSearch(e.target.value); setPage(0); }}
                    InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon sx={{ color: "#64748b", fontSize: 18 }} /></InputAdornment> }}
                    sx={{ width: 260 }}
                />
                <FormControl size="small" sx={{ minWidth: 130 }}>
                    <InputLabel>Category</InputLabel>
                    <Select value={catFilter} label="Category" onChange={e => { setCatFilter(e.target.value); setPage(0); }}>
                        <MenuItem value="All">All Categories</MenuItem>
                        {(categories || []).map(c => <MenuItem key={c.id} value={c.name}>{c.name}</MenuItem>)}
                    </Select>
                </FormControl>
                <FormControl size="small" sx={{ minWidth: 120 }}>
                    <InputLabel>Brand</InputLabel>
                    <Select value={brandFilter} label="Brand" onChange={e => { setBrandFilter(e.target.value); setPage(0); }}>
                        <MenuItem value="All">All Brands</MenuItem>
                        {brands.map(b => <MenuItem key={b} value={b}>{b}</MenuItem>)}
                    </Select>
                </FormControl>
                <FormControl size="small" sx={{ minWidth: 130 }}>
                    <InputLabel>Stock Status</InputLabel>
                    <Select value={stockFilter} label="Stock Status" onChange={e => { setStockFilter(e.target.value); setPage(0); }}>
                        <MenuItem value="All">All Stock</MenuItem>
                        <MenuItem value="In Stock">In Stock</MenuItem>
                        <MenuItem value="Low Stock">Low Stock</MenuItem>
                        <MenuItem value="Out of Stock">Out of Stock</MenuItem>
                    </Select>
                </FormControl>
                <FormControl size="small" sx={{ minWidth: 120 }}>
                    <InputLabel>Status</InputLabel>
                    <Select value={statusFilter} label="Status" onChange={e => { setStatusFilter(e.target.value); setPage(0); }}>
                        <MenuItem value="All">All Status</MenuItem>
                        <MenuItem value="Active">Active</MenuItem>
                        <MenuItem value="Inactive">Inactive</MenuItem>
                    </Select>
                </FormControl>
                <FormControl size="small" sx={{ minWidth: 140 }}>
                    <InputLabel>Sort By</InputLabel>
                    <Select value={sortBy} label="Sort By" onChange={e => setSortBy(e.target.value)}>
                        <MenuItem value="newest">Newest First</MenuItem>
                        <MenuItem value="price-asc">Price: Low to High</MenuItem>
                        <MenuItem value="price-desc">Price: High to Low</MenuItem>
                    </Select>
                </FormControl>
                <Box sx={{ flex: 1 }} />
                <Stack direction="row" spacing={1}>
                    <Tooltip title="Refresh">
                        <IconButton size="small" onClick={onRefresh} sx={{ color: "#94a3b8", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 2, "&:hover": { color: "#818cf8", borderColor: "rgba(99,102,241,0.4)" } }}>
                            <RefreshIcon fontSize="small" />
                        </IconButton>
                    </Tooltip>
                    {onAdd && (
                        <Button variant="contained" startIcon={<AddIcon />} onClick={onAdd} size="small"
                            sx={{ background: "linear-gradient(135deg,#6366f1 0%,#4f46e5 100%)", color: "#fff", fontWeight: 700, px: 2, borderRadius: 2, textTransform: "none", boxShadow: "0 4px 12px rgba(99,102,241,0.35)", "&:hover": { background: "linear-gradient(135deg,#4f46e5 0%,#4338ca 100%)" } }}>
                            Add Product
                        </Button>
                    )}
                </Stack>
            </Box>

            {/* Table */}
            <TableContainer>
                <Table sx={{ minWidth: 1000 }}>
                    <TableHead sx={{ backgroundColor: "rgba(30,41,59,0.65)" }}>
                        <TableRow>
                            <TableCell sx={tableHeadSx}>Image</TableCell>
                            <TableCell sx={tableHeadSx}>Product ID</TableCell>
                            <TableCell sx={tableHeadSx}>Product Name</TableCell>
                            <TableCell sx={tableHeadSx}>Category</TableCell>
                            <TableCell sx={tableHeadSx}>Brand</TableCell>
                            <TableCell sx={tableHeadSx}>SKU</TableCell>
                            <TableCell sx={{ ...tableHeadSx }} align="right">Selling Price</TableCell>
                            <TableCell sx={{ ...tableHeadSx }} align="center">Stock</TableCell>
                            <TableCell sx={{ ...tableHeadSx }} align="center">Stock Status</TableCell>
                            <TableCell sx={{ ...tableHeadSx }} align="center">Status</TableCell>
                            <TableCell sx={{ ...tableHeadSx }} align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginated.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={11} align="center" sx={{ py: 6 }}>
                                    <InboxIcon sx={{ fontSize: 48, color: "#64748b", mb: 1, display: "block", mx: "auto" }} />
                                    <Typography variant="body2" sx={{ color: "#94a3b8" }}>No products found</Typography>
                                </TableCell>
                            </TableRow>
                        ) : paginated.map(prod => {
                            const stockSt = getStockStatus(prod);
                            return (
                                <TableRow key={prod.id} hover sx={{ "&:hover": { bgcolor: "rgba(255,255,255,0.03)" }, transition: "background 0.15s" }}>
                                    <TableCell>
                                        <Avatar src={prod.image} variant="rounded" sx={{ width: 42, height: 42, bgcolor: "rgba(30,41,59,0.8)", border: "1px solid rgba(99,102,241,0.2)", borderRadius: 2 }}>
                                            <ShoppingBagIcon sx={{ color: "#6366f1", fontSize: 20 }} />
                                        </Avatar>
                                    </TableCell>
                                    <TableCell>
                                        <Box component="span" sx={{ fontWeight: 700, color: "#818cf8", bgcolor: "rgba(99,102,241,0.12)", px: 1.2, py: 0.4, borderRadius: 1.5, fontSize: "0.78rem", fontFamily: "monospace" }}>
                                            {prod.id}
                                        </Box>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" sx={{ fontWeight: 700, color: "#f8fafc", maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                            {prod.name}
                                        </Typography>
                                    </TableCell>
                                    <TableCell sx={{ color: "#94a3b8", fontSize: "0.83rem" }}>{prod.category}</TableCell>
                                    <TableCell sx={{ color: "#cbd5e1", fontSize: "0.83rem" }}>{prod.brand}</TableCell>
                                    <TableCell sx={{ color: "#64748b", fontSize: "0.78rem", fontFamily: "monospace" }}>{prod.sku}</TableCell>
                                    <TableCell align="right" sx={{ fontWeight: 800, color: "#10b981", fontSize: "0.92rem" }}>
                                        ₹{Number(prod.sellingPrice || 0).toLocaleString()}
                                    </TableCell>
                                    <TableCell align="center">
                                        <Box component="span" sx={{ fontWeight: 700, color: "#e2e8f0", bgcolor: "rgba(30,41,59,0.7)", px: 1.5, py: 0.4, borderRadius: 1.5, fontSize: "0.85rem" }}>
                                            {prod.stock}
                                        </Box>
                                    </TableCell>
                                    <TableCell align="center">{stockStatusChip(stockSt)}</TableCell>
                                    <TableCell align="center">{productStatusChip(prod.status)}</TableCell>
                                    <TableCell align="right">
                                        <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 0.5 }}>
                                            {onView && (
                                                <Tooltip title="View Product">
                                                    <IconButton size="small" onClick={() => onView(prod)} sx={{ color: "#60a5fa", "&:hover": { bgcolor: "rgba(59,130,246,0.15)" } }}>
                                                        <VisibilityIcon fontSize="small" />
                                                    </IconButton>
                                                </Tooltip>
                                            )}
                                            <Tooltip title="Edit Product">
                                                <IconButton size="small" onClick={() => onEdit(prod)} sx={{ color: "#818cf8", "&:hover": { bgcolor: "rgba(99,102,241,0.15)" } }}>
                                                    <EditIcon fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                            <Tooltip title="Update Stock">
                                                <IconButton size="small" onClick={() => onUpdateStock(prod)} sx={{ color: "#f59e0b", "&:hover": { bgcolor: "rgba(245,158,11,0.15)" } }}>
                                                    <InventoryIcon fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                            <Tooltip title="Delete Product">
                                                <IconButton size="small" onClick={() => onDelete(prod)} sx={{ color: "#f87171", "&:hover": { bgcolor: "rgba(239,68,68,0.15)" } }}>
                                                    <DeleteIcon fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>
            <TablePagination
                rowsPerPageOptions={[5, 10, 25]} component="div"
                count={filtered.length} rowsPerPage={rowsPerPage} page={page}
                onPageChange={(_, p) => setPage(p)}
                onRowsPerPageChange={e => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
                sx={{ borderTop: "1px solid rgba(255,255,255,0.08)", color: "#94a3b8" }}
            />
        </Paper>
    );
}
