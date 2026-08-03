import React, { useState } from "react";
import {
    Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead,
    TableRow, TablePagination, Typography, Chip, IconButton, Tooltip,
    Avatar, TextField, InputAdornment, FormControl, InputLabel, Select,
    MenuItem, Button, Stack
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import RefreshIcon from "@mui/icons-material/Refresh";
import AddIcon from "@mui/icons-material/Add";
import CategoryIcon from "@mui/icons-material/Category";
import InboxIcon from "@mui/icons-material/Inbox";

const tableHeadSx = { fontWeight: 800, color: "#94a3b8", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.5px" };
const glassPaper = { borderRadius: 3.5, backgroundColor: "rgba(15,23,42,0.68)", backdropFilter: "blur(16px) saturate(180%)", border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 8px 32px rgba(0,0,0,0.37)" };

export default function CategoryTable({ categories, getProductCount, onAdd, onEdit, onDelete, onRefresh }) {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const filtered = categories.filter(cat => {
        const matchSearch = !search || cat.name.toLowerCase().includes(search.toLowerCase()) || cat.id.toLowerCase().includes(search.toLowerCase());
        const matchStatus = statusFilter === "All" || cat.status === statusFilter;
        return matchSearch && matchStatus;
    });

    const paginated = filtered.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

    const statusChip = (status) => (
        <Chip label={status} size="small" sx={{
            fontWeight: 700, fontSize: "0.73rem", borderRadius: 1.5, px: 0.5,
            backgroundColor: status === "Active" ? "rgba(16,185,129,0.12)" : "rgba(239,68,68,0.12)",
            color: status === "Active" ? "#10b981" : "#f87171",
            border: `1px solid ${status === "Active" ? "rgba(16,185,129,0.3)" : "rgba(239,68,68,0.3)"}`,
        }} />
    );

    return (
        <Paper elevation={0} sx={glassPaper}>
            {/* Toolbar */}
            <Box sx={{ p: 2.5, display: "flex", flexWrap: "wrap", gap: 2, alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
                <TextField
                    size="small" placeholder="Search categories..."
                    value={search} onChange={e => { setSearch(e.target.value); setPage(0); }}
                    InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon sx={{ color: "#64748b", fontSize: 18 }} /></InputAdornment> }}
                    sx={{ width: 240 }}
                />
                <FormControl size="small" sx={{ minWidth: 140 }}>
                    <InputLabel>Status</InputLabel>
                    <Select value={statusFilter} label="Status" onChange={e => { setStatusFilter(e.target.value); setPage(0); }}>
                        <MenuItem value="All">All Status</MenuItem>
                        <MenuItem value="Active">Active</MenuItem>
                        <MenuItem value="Inactive">Inactive</MenuItem>
                    </Select>
                </FormControl>

                <Box sx={{ flex: 1 }} />

                <Stack direction="row" spacing={1}>
                    <Tooltip title="Refresh">
                        <IconButton size="small" onClick={onRefresh} sx={{ color: "#94a3b8", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 2, "&:hover": { color: "#818cf8", borderColor: "rgba(99,102,241,0.4)" } }}>
                            <RefreshIcon fontSize="small" />
                        </IconButton>
                    </Tooltip>
                    <Button
                        variant="contained" startIcon={<AddIcon />} onClick={onAdd} size="small"
                        sx={{ background: "linear-gradient(135deg,#6366f1 0%,#4f46e5 100%)", color: "#fff", fontWeight: 700, px: 2, borderRadius: 2, textTransform: "none", boxShadow: "0 4px 12px rgba(99,102,241,0.35)", "&:hover": { background: "linear-gradient(135deg,#4f46e5 0%,#4338ca 100%)" } }}
                    >
                        Add Category
                    </Button>
                </Stack>
            </Box>

            {/* Table */}
            <TableContainer>
                <Table sx={{ minWidth: 800 }}>
                    <TableHead sx={{ backgroundColor: "rgba(30,41,59,0.65)" }}>
                        <TableRow>
                            <TableCell sx={tableHeadSx}>Image</TableCell>
                            <TableCell sx={tableHeadSx}>Category ID</TableCell>
                            <TableCell sx={tableHeadSx}>Category Name</TableCell>
                            <TableCell sx={tableHeadSx}>Description</TableCell>
                            <TableCell sx={{ ...tableHeadSx }} align="center">No. of Products</TableCell>
                            <TableCell sx={{ ...tableHeadSx }} align="center">Status</TableCell>
                            <TableCell sx={tableHeadSx}>Created Date</TableCell>
                            <TableCell sx={{ ...tableHeadSx }} align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginated.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={8} align="center" sx={{ py: 6 }}>
                                    <InboxIcon sx={{ fontSize: 48, color: "#64748b", mb: 1, display: "block", mx: "auto" }} />
                                    <Typography variant="body2" sx={{ color: "#94a3b8" }}>No categories found</Typography>
                                </TableCell>
                            </TableRow>
                        ) : paginated.map((cat) => (
                            <TableRow key={cat.id} hover sx={{ "&:hover": { bgcolor: "rgba(255,255,255,0.03)" }, transition: "background 0.15s" }}>
                                <TableCell>
                                    <Avatar src={cat.image} variant="rounded" sx={{ width: 42, height: 42, bgcolor: "rgba(30,41,59,0.8)", border: "1px solid rgba(99,102,241,0.2)", borderRadius: 2 }}>
                                        <CategoryIcon sx={{ color: "#6366f1", fontSize: 20 }} />
                                    </Avatar>
                                </TableCell>
                                <TableCell>
                                    <Box component="span" sx={{ fontWeight: 700, color: "#818cf8", bgcolor: "rgba(99,102,241,0.12)", px: 1.2, py: 0.4, borderRadius: 1.5, fontSize: "0.78rem", fontFamily: "monospace" }}>
                                        {cat.id}
                                    </Box>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="body2" sx={{ fontWeight: 700, color: "#f8fafc" }}>{cat.name}</Typography>
                                </TableCell>
                                <TableCell sx={{ color: "#94a3b8", fontSize: "0.83rem", maxWidth: 200 }}>
                                    <Typography variant="body2" sx={{ color: "#94a3b8", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                        {cat.description || "—"}
                                    </Typography>
                                </TableCell>
                                <TableCell align="center">
                                    <Box component="span" sx={{ fontWeight: 700, color: "#e2e8f0", bgcolor: "rgba(30,41,59,0.7)", px: 1.5, py: 0.4, borderRadius: 1.5, fontSize: "0.85rem" }}>
                                        {getProductCount(cat.name)}
                                    </Box>
                                </TableCell>
                                <TableCell align="center">{statusChip(cat.status)}</TableCell>
                                <TableCell sx={{ color: "#94a3b8", fontSize: "0.82rem" }}>
                                    {cat.createdAt ? new Date(cat.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—"}
                                </TableCell>
                                <TableCell align="right">
                                    <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 0.5 }}>
                                        <Tooltip title="Edit Category">
                                            <IconButton size="small" onClick={() => onEdit(cat)} sx={{ color: "#818cf8", "&:hover": { bgcolor: "rgba(99,102,241,0.15)" } }}>
                                                <EditIcon fontSize="small" />
                                            </IconButton>
                                        </Tooltip>
                                        <Tooltip title="Delete Category">
                                            <IconButton size="small" onClick={() => onDelete(cat)} sx={{ color: "#f87171", "&:hover": { bgcolor: "rgba(239,68,68,0.15)" } }}>
                                                <DeleteIcon fontSize="small" />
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
