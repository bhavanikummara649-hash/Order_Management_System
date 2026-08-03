import React, { useState } from "react";
import {
    Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead,
    TableRow, TablePagination, Typography, Chip, IconButton, Tooltip,
    Avatar, TextField, InputAdornment, FormControl, InputLabel, Select,
    MenuItem, Button, Stack, Alert
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import InventoryIcon from "@mui/icons-material/Inventory";
import RefreshIcon from "@mui/icons-material/Refresh";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import InboxIcon from "@mui/icons-material/Inbox";

const tableHeadSx = { fontWeight: 800, color: "#94a3b8", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px" };
const glassPaper = { borderRadius: 3.5, backgroundColor: "rgba(15,23,42,0.68)", backdropFilter: "blur(16px) saturate(180%)", border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 8px 32px rgba(0,0,0,0.37)" };

function stockStatusChip(status) {
    const configs = {
        "In Stock":     { bg: "rgba(16,185,129,0.12)",  color: "#10b981", border: "rgba(16,185,129,0.3)" },
        "Low Stock":    { bg: "rgba(245,158,11,0.12)",  color: "#f59e0b", border: "rgba(245,158,11,0.3)" },
        "Out of Stock": { bg: "rgba(239,68,68,0.12)",   color: "#f87171", border: "rgba(239,68,68,0.3)" },
    };
    const cfg = configs[status] || configs["In Stock"];
    return <Chip label={status} size="small" sx={{ fontWeight: 700, fontSize: "0.72rem", borderRadius: 1.5, backgroundColor: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}` }} />;
}

export default function InventoryTable({ products, categories, getStockStatus, onUpdateStock, onRefresh, filterStatus }) {
    const [search, setSearch] = useState("");
    const [catFilter, setCatFilter] = useState("All");
    const [stockFilter, setStockFilter] = useState(filterStatus || "All");
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const filtered = products.filter(p => {
        const q = search.toLowerCase();
        const matchSearch = !search || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q);
        const matchCat = catFilter === "All" || p.category === catFilter;
        const stockSt = getStockStatus(p);
        const matchStock = stockFilter === "All" || stockSt === stockFilter;
        return matchSearch && matchCat && matchStock;
    });

    const paginated = filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

    // Low stock alerts
    const lowStockItems = products.filter(p => {
        const st = getStockStatus(p);
        return st === "Low Stock";
    });

    return (
        <Box>
            {/* Low Stock Alerts */}
            {lowStockItems.length > 0 && (
                <Box sx={{ mb: 2.5 }}>
                    {lowStockItems.slice(0, 3).map(p => (
                        <Alert key={p.id} severity="warning" icon={<WarningAmberIcon />}
                            sx={{ mb: 1, bgcolor: "rgba(245,158,11,0.08)", color: "#f8fafc", border: "1px solid rgba(245,158,11,0.2)", borderRadius: 2,
                                "& .MuiAlert-icon": { color: "#f59e0b" } }}>
                            <strong>{p.name}</strong> has only <strong>{p.stock}</strong> item{p.stock !== 1 ? "s" : ""} remaining. (Low Stock Limit: {p.lowStockLimit})
                        </Alert>
                    ))}
                    {lowStockItems.length > 3 && (
                        <Typography variant="caption" sx={{ color: "#f59e0b", ml: 1 }}>
                            +{lowStockItems.length - 3} more low stock items
                        </Typography>
                    )}
                </Box>
            )}

            <Paper elevation={0} sx={glassPaper}>
                {/* Toolbar */}
                <Box sx={{ p: 2.5, display: "flex", flexWrap: "wrap", gap: 1.5, alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                    <TextField
                        size="small" placeholder="Search products..."
                        value={search} onChange={e => { setSearch(e.target.value); setPage(0); }}
                        InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon sx={{ color: "#64748b", fontSize: 18 }} /></InputAdornment> }}
                        sx={{ width: 230 }}
                    />
                    <FormControl size="small" sx={{ minWidth: 130 }}>
                        <InputLabel>Category</InputLabel>
                        <Select value={catFilter} label="Category" onChange={e => { setCatFilter(e.target.value); setPage(0); }}>
                            <MenuItem value="All">All Categories</MenuItem>
                            {(categories || []).map(c => <MenuItem key={c.id} value={c.name}>{c.name}</MenuItem>)}
                        </Select>
                    </FormControl>
                    <FormControl size="small" sx={{ minWidth: 140 }}>
                        <InputLabel>Stock Status</InputLabel>
                        <Select value={stockFilter} label="Stock Status" onChange={e => { setStockFilter(e.target.value); setPage(0); }}>
                            <MenuItem value="All">All Stock</MenuItem>
                            <MenuItem value="In Stock">In Stock</MenuItem>
                            <MenuItem value="Low Stock">Low Stock</MenuItem>
                            <MenuItem value="Out of Stock">Out of Stock</MenuItem>
                        </Select>
                    </FormControl>
                    <Box sx={{ flex: 1 }} />
                    <Tooltip title="Refresh">
                        <IconButton size="small" onClick={onRefresh} sx={{ color: "#94a3b8", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 2, "&:hover": { color: "#818cf8", borderColor: "rgba(99,102,241,0.4)" } }}>
                            <RefreshIcon fontSize="small" />
                        </IconButton>
                    </Tooltip>
                </Box>

                {/* Table */}
                <TableContainer>
                    <Table sx={{ minWidth: 900 }}>
                        <TableHead sx={{ backgroundColor: "rgba(30,41,59,0.65)" }}>
                            <TableRow>
                                <TableCell sx={tableHeadSx}>Image</TableCell>
                                <TableCell sx={tableHeadSx}>Product Name</TableCell>
                                <TableCell sx={tableHeadSx}>Category</TableCell>
                                <TableCell sx={tableHeadSx}>SKU</TableCell>
                                <TableCell sx={{ ...tableHeadSx }} align="center">Available Qty</TableCell>
                                <TableCell sx={{ ...tableHeadSx }} align="center">Low Stock Limit</TableCell>
                                <TableCell sx={{ ...tableHeadSx }} align="center">Stock Status</TableCell>
                                <TableCell sx={tableHeadSx}>Last Updated</TableCell>
                                <TableCell sx={{ ...tableHeadSx }} align="right">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {paginated.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={9} align="center" sx={{ py: 6 }}>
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
                                            <Typography variant="body2" sx={{ fontWeight: 700, color: "#f8fafc" }}>{prod.name}</Typography>
                                            <Typography variant="caption" sx={{ color: "#818cf8", fontFamily: "monospace" }}>{prod.id}</Typography>
                                        </TableCell>
                                        <TableCell sx={{ color: "#94a3b8", fontSize: "0.83rem" }}>{prod.category}</TableCell>
                                        <TableCell sx={{ color: "#64748b", fontSize: "0.78rem", fontFamily: "monospace" }}>{prod.sku}</TableCell>
                                        <TableCell align="center">
                                            <Typography variant="body2" sx={{ fontWeight: 800, color: stockSt === "Out of Stock" ? "#f87171" : stockSt === "Low Stock" ? "#f59e0b" : "#10b981" }}>
                                                {prod.stock}
                                            </Typography>
                                        </TableCell>
                                        <TableCell align="center">
                                            <Typography variant="body2" sx={{ color: "#94a3b8" }}>{prod.lowStockLimit}</Typography>
                                        </TableCell>
                                        <TableCell align="center">{stockStatusChip(stockSt)}</TableCell>
                                        <TableCell sx={{ color: "#64748b", fontSize: "0.8rem" }}>
                                            {prod.updatedAt ? new Date(prod.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—"}
                                        </TableCell>
                                        <TableCell align="right">
                                            <Tooltip title="Update Stock">
                                                <IconButton size="small" onClick={() => onUpdateStock(prod)} sx={{ color: "#f59e0b", "&:hover": { bgcolor: "rgba(245,158,11,0.15)" } }}>
                                                    <InventoryIcon fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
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
        </Box>
    );
}
