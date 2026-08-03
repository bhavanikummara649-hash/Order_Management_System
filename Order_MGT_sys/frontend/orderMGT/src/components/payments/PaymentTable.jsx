import React, { useState } from "react";
import {
    Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead,
    TableRow, TablePagination, Typography, Chip, IconButton, Tooltip,
    TextField, InputAdornment, FormControl, InputLabel, Select,
    MenuItem, Button, Stack
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import RefreshIcon from "@mui/icons-material/Refresh";
import InboxIcon from "@mui/icons-material/Inbox";

const tableHeadSx = { fontWeight: 800, color: "#94a3b8", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px" };
const glassPaper = { borderRadius: 3.5, backgroundColor: "rgba(15,23,42,0.68)", backdropFilter: "blur(16px) saturate(180%)", border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 8px 32px rgba(0,0,0,0.37)" };

function statusChip(status) {
    const configs = {
        Paid:      { bg: "rgba(16,185,129,0.12)",  color: "#10b981", border: "rgba(16,185,129,0.3)" },
        Pending:   { bg: "rgba(245,158,11,0.12)",  color: "#f59e0b", border: "rgba(245,158,11,0.3)" },
        Failed:    { bg: "rgba(239,68,68,0.12)",   color: "#f87171", border: "rgba(239,68,68,0.3)" },
        Refunded:  { bg: "rgba(139,92,246,0.12)",  color: "#a78bfa", border: "rgba(139,92,246,0.3)" },
    };
    const cfg = configs[status] || configs.Pending;
    return <Chip label={status} size="small" sx={{ fontWeight: 700, fontSize: "0.72rem", borderRadius: 1.5, backgroundColor: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}` }} />;
}

const PAYMENT_METHODS = ["Cash on Delivery", "Credit Card", "Debit Card", "UPI", "Net Banking", "Wallet"];
const PAYMENT_STATUSES = ["Paid", "Pending", "Failed", "Refunded"];

export default function PaymentTable({ payments, onView, onEditStatus, onRefresh, filterStatus }) {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState(filterStatus || "All");
    const [methodFilter, setMethodFilter] = useState("All");
    const [dateFilter, setDateFilter] = useState("");
    const [sortBy, setSortBy] = useState("newest");
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const filtered = payments.filter(p => {
        const q = search.toLowerCase();
        const matchSearch = !search || p.id.toLowerCase().includes(q) || p.orderId.toLowerCase().includes(q) || p.customerName.toLowerCase().includes(q);
        const matchStatus = statusFilter === "All" || p.status === statusFilter;
        const matchMethod = methodFilter === "All" || p.paymentMethod === methodFilter;
        const matchDate = !dateFilter || p.paymentDate.startsWith(dateFilter);
        return matchSearch && matchStatus && matchMethod && matchDate;
    }).sort((a, b) => {
        if (sortBy === "newest") return new Date(b.paymentDate) - new Date(a.paymentDate);
        if (sortBy === "oldest") return new Date(a.paymentDate) - new Date(b.paymentDate);
        if (sortBy === "amount-desc") return b.amount - a.amount;
        return 0;
    });

    const paginated = filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

    return (
        <Paper elevation={0} sx={glassPaper}>
            {/* Toolbar */}
            <Box sx={{ p: 2.5, display: "flex", flexWrap: "wrap", gap: 1.5, alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                <TextField
                    size="small" placeholder="Search by Payment ID, Order ID, Customer..."
                    value={search} onChange={e => { setSearch(e.target.value); setPage(0); }}
                    InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon sx={{ color: "#64748b", fontSize: 18 }} /></InputAdornment> }}
                    sx={{ width: 280 }}
                />
                <FormControl size="small" sx={{ minWidth: 130 }}>
                    <InputLabel>Status</InputLabel>
                    <Select value={statusFilter} label="Status" onChange={e => { setStatusFilter(e.target.value); setPage(0); }}>
                        <MenuItem value="All">All Status</MenuItem>
                        {PAYMENT_STATUSES.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
                    </Select>
                </FormControl>
                <FormControl size="small" sx={{ minWidth: 160 }}>
                    <InputLabel>Payment Method</InputLabel>
                    <Select value={methodFilter} label="Payment Method" onChange={e => { setMethodFilter(e.target.value); setPage(0); }}>
                        <MenuItem value="All">All Methods</MenuItem>
                        {PAYMENT_METHODS.map(m => <MenuItem key={m} value={m}>{m}</MenuItem>)}
                    </Select>
                </FormControl>
                <TextField
                    size="small" type="month" label="Month Filter" value={dateFilter}
                    onChange={e => { setDateFilter(e.target.value); setPage(0); }}
                    InputLabelProps={{ shrink: true }} sx={{ width: 160 }}
                />
                <FormControl size="small" sx={{ minWidth: 150 }}>
                    <InputLabel>Sort By</InputLabel>
                    <Select value={sortBy} label="Sort By" onChange={e => setSortBy(e.target.value)}>
                        <MenuItem value="newest">Newest First</MenuItem>
                        <MenuItem value="oldest">Oldest First</MenuItem>
                        <MenuItem value="amount-desc">Highest Amount</MenuItem>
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
                            <TableCell sx={tableHeadSx}>Payment ID</TableCell>
                            <TableCell sx={tableHeadSx}>Order ID</TableCell>
                            <TableCell sx={tableHeadSx}>Customer Name</TableCell>
                            <TableCell sx={tableHeadSx}>Payment Method</TableCell>
                            <TableCell sx={{ ...tableHeadSx }} align="right">Amount</TableCell>
                            <TableCell sx={{ ...tableHeadSx }} align="center">Status</TableCell>
                            <TableCell sx={tableHeadSx}>Payment Date</TableCell>
                            <TableCell sx={{ ...tableHeadSx }} align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginated.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={8} align="center" sx={{ py: 6 }}>
                                    <InboxIcon sx={{ fontSize: 48, color: "#64748b", mb: 1, display: "block", mx: "auto" }} />
                                    <Typography variant="body2" sx={{ color: "#94a3b8" }}>No payments found</Typography>
                                </TableCell>
                            </TableRow>
                        ) : paginated.map(pay => (
                            <TableRow key={pay.id} hover sx={{ "&:hover": { bgcolor: "rgba(255,255,255,0.03)" }, transition: "background 0.15s" }}>
                                <TableCell>
                                    <Box component="span" sx={{ fontWeight: 700, color: "#818cf8", bgcolor: "rgba(99,102,241,0.12)", px: 1.2, py: 0.4, borderRadius: 1.5, fontSize: "0.78rem", fontFamily: "monospace" }}>
                                        {pay.id}
                                    </Box>
                                </TableCell>
                                <TableCell sx={{ color: "#94a3b8", fontFamily: "monospace", fontSize: "0.83rem" }}>{pay.orderId}</TableCell>
                                <TableCell sx={{ color: "#f8fafc", fontWeight: 600, fontSize: "0.85rem" }}>{pay.customerName}</TableCell>
                                <TableCell>
                                    <Chip label={pay.paymentMethod} size="small" sx={{ bgcolor: "rgba(30,41,59,0.7)", color: "#94a3b8", border: "1px solid rgba(255,255,255,0.08)", fontSize: "0.75rem" }} />
                                </TableCell>
                                <TableCell align="right" sx={{ fontWeight: 800, color: "#10b981", fontSize: "0.92rem" }}>
                                    ₹{Number(pay.amount || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </TableCell>
                                <TableCell align="center">{statusChip(pay.status)}</TableCell>
                                <TableCell sx={{ color: "#94a3b8", fontSize: "0.82rem" }}>
                                    {pay.paymentDate ? new Date(pay.paymentDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—"}
                                </TableCell>
                                <TableCell align="right">
                                    <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 0.5 }}>
                                        <Tooltip title="View Payment">
                                            <IconButton size="small" onClick={() => onView(pay)} sx={{ color: "#60a5fa", "&:hover": { bgcolor: "rgba(59,130,246,0.15)" } }}>
                                                <VisibilityIcon fontSize="small" />
                                            </IconButton>
                                        </Tooltip>
                                        <Tooltip title="Edit Payment Status">
                                            <IconButton size="small" onClick={() => onEditStatus(pay)} sx={{ color: "#818cf8", "&:hover": { bgcolor: "rgba(99,102,241,0.15)" } }}>
                                                <EditIcon fontSize="small" />
                                            </IconButton>
                                        </Tooltip>
                                    </Box>
                                </TableCell>
                            </TableRow>
                        ))}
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
