import React from "react";
import {
    Paper,
    Grid,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Button,
    InputAdornment,
    IconButton,
    Tooltip
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import FilterListIcon from "@mui/icons-material/FilterList";

export default function OrderFilters({
    search,
    onSearchChange,
    statusFilter,
    onStatusChange,
    sortBy,
    onSortChange,
    onReset
}) {
    return (
        <Paper
            elevation={0}
            sx={{
                p: 2.5,
                mb: 3.5,
                borderRadius: 3,
                backgroundColor: "rgba(15, 23, 42, 0.68)",
                backdropFilter: "blur(16px) saturate(180%)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)"
            }}
        >
            <Grid container spacing={2} alignItems="center">
                {/* Search Bar */}
                <Grid item xs={12} md={5}>
                    <TextField
                        fullWidth
                        size="medium"
                        placeholder="Search by customer name, product, or order ID..."
                        value={search}
                        onChange={(e) => onSearchChange(e.target.value)}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon sx={{ color: "#6366f1" }} />
                                </InputAdornment>
                            ),
                            endAdornment: search ? (
                                <InputAdornment position="end">
                                    <IconButton size="small" onClick={() => onSearchChange("")} sx={{ color: "#94a3b8" }}>
                                        <ClearIcon fontSize="small" />
                                    </IconButton>
                                </InputAdornment>
                            ) : null
                        }}
                        sx={{
                            "& .MuiOutlinedInput-root": {
                                borderRadius: 2.5,
                                backgroundColor: "rgba(30, 41, 59, 0.5)",
                                "& hover fieldset": {
                                    borderColor: "rgba(99, 102, 241, 0.4)"
                                },
                                "&.Mui-focused fieldset": {
                                    borderColor: "#6366f1",
                                    borderWidth: 2
                                }
                            }
                        }}
                    />
                </Grid>

                {/* Status Filter Dropdown */}
                <Grid item xs={12} sm={6} md={3}>
                    <FormControl fullWidth size="medium">
                        <InputLabel id="status-filter-label" sx={{ color: "#94a3b8", fontWeight: 600 }}>
                            Filter by Status
                        </InputLabel>
                        <Select
                            labelId="status-filter-label"
                            value={statusFilter}
                            label="Filter by Status"
                            onChange={(e) => onStatusChange(e.target.value)}
                            sx={{
                                borderRadius: 2.5,
                                backgroundColor: "rgba(30, 41, 59, 0.5)",
                                fontWeight: 600,
                                color: "#f8fafc"
                            }}
                        >
                            <MenuItem value="All">All Statuses</MenuItem>
                            <MenuItem value="Pending">Pending</MenuItem>
                            <MenuItem value="Processing">Processing</MenuItem>
                            <MenuItem value="Completed">Completed</MenuItem>
                            <MenuItem value="Delivered">Delivered</MenuItem>
                            <MenuItem value="Cancelled">Cancelled</MenuItem>
                        </Select>
                    </FormControl>
                </Grid>

                {/* Sort By Dropdown */}
                <Grid item xs={12} sm={6} md={3}>
                    <FormControl fullWidth size="medium">
                        <InputLabel id="sort-filter-label" sx={{ color: "#94a3b8", fontWeight: 600 }}>
                            Sort By
                        </InputLabel>
                        <Select
                            labelId="sort-filter-label"
                            value={sortBy}
                            label="Sort By"
                            onChange={(e) => onSortChange(e.target.value)}
                            sx={{
                                borderRadius: 2.5,
                                backgroundColor: "rgba(30, 41, 59, 0.5)",
                                fontWeight: 600,
                                color: "#f8fafc"
                            }}
                        >
                            <MenuItem value="newest">Newest First</MenuItem>
                            <MenuItem value="oldest">Oldest First</MenuItem>
                            <MenuItem value="price_high">Price: High to Low</MenuItem>
                            <MenuItem value="price_low">Price: Low to High</MenuItem>
                            <MenuItem value="quantity_high">Quantity: High to Low</MenuItem>
                        </Select>
                    </FormControl>
                </Grid>

                {/* Reset Button */}
                <Grid item xs={12} md={1} sx={{ display: "flex", justifyContent: "flex-end" }}>
                    <Tooltip title="Reset Filters">
                        <Button
                            fullWidth
                            variant="outlined"
                            onClick={onReset}
                            sx={{
                                height: 53,
                                borderRadius: 2.5,
                                borderColor: "#e2e8f0",
                                color: "#64748b",
                                textTransform: "none",
                                fontWeight: 700,
                                minWidth: 48,
                                "&:hover": {
                                    borderColor: "#cbd5e1",
                                    backgroundColor: "#f1f5f9",
                                    color: "#0f172a"
                                }
                            }}
                        >
                            <RestartAltIcon fontSize="medium" />
                        </Button>
                    </Tooltip>
                </Grid>
            </Grid>
        </Paper>
    );
}
