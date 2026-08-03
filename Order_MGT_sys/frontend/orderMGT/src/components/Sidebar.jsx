import React, { useState } from "react";
import {
    Box, Typography, List, ListItemButton, ListItemIcon, ListItemText,
    Collapse, Divider, IconButton, Tooltip
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import AddBoxIcon from "@mui/icons-material/AddBox";
import CategoryIcon from "@mui/icons-material/Category";
import InventoryIcon from "@mui/icons-material/Inventory";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import RemoveShoppingCartIcon from "@mui/icons-material/RemoveShoppingCart";
import PaymentIcon from "@mui/icons-material/Payment";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import ReplayIcon from "@mui/icons-material/Replay";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ListAltIcon from "@mui/icons-material/ListAlt";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import MenuIcon from "@mui/icons-material/Menu";

const SIDEBAR_W = 240;
const COLLAPSED_W = 64;

const glassBase = {
    background: "rgba(15, 23, 42, 0.82)",
    backdropFilter: "blur(20px) saturate(180%)",
    borderRight: "1px solid rgba(255,255,255,0.08)",
};

const menuItems = [
    {
        label: "Orders",
        icon: <LocalShippingIcon fontSize="small" />,
        page: "orders",
    },
    {
        label: "Products",
        icon: <ShoppingBagIcon fontSize="small" />,
        children: [
            { label: "All Products", icon: <ListAltIcon fontSize="small" />, page: "all-products" },
            { label: "Add Product",  icon: <AddBoxIcon fontSize="small" />,   page: "add-product"  },
            { label: "Categories",   icon: <CategoryIcon fontSize="small" />,  page: "categories"   },
        ],
    },
    {
        label: "Inventory",
        icon: <InventoryIcon fontSize="small" />,
        children: [
            { label: "Stock Management", icon: <InventoryIcon fontSize="small" />,       page: "stock-management" },
            { label: "Low Stock",        icon: <WarningAmberIcon fontSize="small" />,    page: "low-stock"        },
            { label: "Out of Stock",     icon: <RemoveShoppingCartIcon fontSize="small" />, page: "out-of-stock"  },
        ],
    },
    {
        label: "Payments",
        icon: <PaymentIcon fontSize="small" />,
        children: [
            { label: "All Payments",      icon: <PaymentIcon fontSize="small" />,          page: "all-payments"      },
            { label: "Paid",              icon: <CheckCircleOutlineIcon fontSize="small" />, page: "paid-payments"    },
            { label: "Pending",           icon: <HourglassEmptyIcon fontSize="small" />,    page: "pending-payments" },
            { label: "Failed",            icon: <ErrorOutlineIcon fontSize="small" />,       page: "failed-payments"  },
            { label: "Refunded",          icon: <ReplayIcon fontSize="small" />,             page: "refunded-payments"},
        ],
    },
];

export default function Sidebar({ currentPage, onNavigate }) {
    const [collapsed, setCollapsed] = useState(false);
    const [open, setOpen] = useState({ Products: true, Inventory: false, Payments: false });

    const toggleGroup = (label) => {
        if (collapsed) { setCollapsed(false); setOpen(o => ({ ...o, [label]: true })); return; }
        setOpen(o => ({ ...o, [label]: !o[label] }));
    };

    const sidebarW = collapsed ? COLLAPSED_W : SIDEBAR_W;

    const isActive = (page) => currentPage === page;

    return (
        <Box
            sx={{
                width: sidebarW,
                minHeight: "100vh",
                position: "fixed",
                top: 0,
                left: 0,
                zIndex: 1200,
                ...glassBase,
                display: "flex",
                flexDirection: "column",
                transition: "width 0.25s cubic-bezier(.4,0,.2,1)",
                overflow: "hidden",
            }}
        >
            {/* Brand Header */}
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: collapsed ? "center" : "space-between", px: collapsed ? 1 : 2, py: 2, minHeight: 64 }}>
                {!collapsed && (
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.2 }}>
                        <Box sx={{
                            width: 34, height: 34,
                            background: "linear-gradient(135deg,#6366f1 0%,#4f46e5 100%)",
                            borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center",
                            boxShadow: "0 4px 12px rgba(99,102,241,0.4)",
                        }}>
                            <LocalShippingIcon sx={{ color: "#fff", fontSize: 18 }} />
                        </Box>
                        <Typography sx={{ fontWeight: 800, color: "#f8fafc", fontSize: "1rem", letterSpacing: "-0.3px", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                            OrderHub
                        </Typography>
                    </Box>
                )}
                <Tooltip title={collapsed ? "Expand sidebar" : "Collapse sidebar"} placement="right">
                    <IconButton size="small" onClick={() => setCollapsed(c => !c)} sx={{ color: "#94a3b8", "&:hover": { color: "#818cf8", bgcolor: "rgba(99,102,241,0.1)" } }}>
                        {collapsed ? <MenuIcon fontSize="small" /> : <MenuOpenIcon fontSize="small" />}
                    </IconButton>
                </Tooltip>
            </Box>

            <Divider sx={{ borderColor: "rgba(255,255,255,0.06)" }} />

            {/* Navigation */}
            <Box sx={{ flex: 1, overflowY: "auto", overflowX: "hidden", pt: 1, pb: 2 }}>
                <List dense disablePadding>
                    {menuItems.map((item) => {
                        const hasChildren = Boolean(item.children);
                        const groupOpen = open[item.label];

                        if (!hasChildren) {
                            const active = isActive(item.page);
                            return (
                                <Tooltip key={item.label} title={collapsed ? item.label : ""} placement="right">
                                    <ListItemButton
                                        onClick={() => onNavigate(item.page)}
                                        sx={{
                                            mx: 1, my: 0.25, borderRadius: 2, py: 1,
                                            justifyContent: collapsed ? "center" : "flex-start",
                                            backgroundColor: active ? "rgba(99,102,241,0.18)" : "transparent",
                                            borderLeft: active ? "3px solid #6366f1" : "3px solid transparent",
                                            "&:hover": { bgcolor: "rgba(99,102,241,0.12)", borderLeft: "3px solid rgba(99,102,241,0.5)" },
                                        }}
                                    >
                                        <ListItemIcon sx={{ color: active ? "#818cf8" : "#64748b", minWidth: collapsed ? 0 : 36, mr: collapsed ? 0 : 0 }}>
                                            {item.icon}
                                        </ListItemIcon>
                                        {!collapsed && (
                                            <ListItemText
                                                primary={item.label}
                                                primaryTypographyProps={{ fontSize: "0.875rem", fontWeight: active ? 700 : 500, color: active ? "#f8fafc" : "#cbd5e1" }}
                                            />
                                        )}
                                    </ListItemButton>
                                </Tooltip>
                            );
                        }

                        // Group with children
                        const anyChildActive = item.children.some(c => isActive(c.page));
                        return (
                            <React.Fragment key={item.label}>
                                <Tooltip title={collapsed ? item.label : ""} placement="right">
                                    <ListItemButton
                                        onClick={() => toggleGroup(item.label)}
                                        sx={{
                                            mx: 1, my: 0.25, borderRadius: 2, py: 1,
                                            justifyContent: collapsed ? "center" : "flex-start",
                                            backgroundColor: anyChildActive && collapsed ? "rgba(99,102,241,0.18)" : "transparent",
                                            "&:hover": { bgcolor: "rgba(255,255,255,0.05)" },
                                        }}
                                    >
                                        <ListItemIcon sx={{ color: anyChildActive ? "#818cf8" : "#64748b", minWidth: collapsed ? 0 : 36 }}>
                                            {item.icon}
                                        </ListItemIcon>
                                        {!collapsed && (
                                            <>
                                                <ListItemText
                                                    primary={item.label}
                                                    primaryTypographyProps={{ fontSize: "0.8rem", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.5px" }}
                                                />
                                                {groupOpen ? <ExpandLessIcon sx={{ color: "#64748b", fontSize: 16 }} /> : <ExpandMoreIcon sx={{ color: "#64748b", fontSize: 16 }} />}
                                            </>
                                        )}
                                    </ListItemButton>
                                </Tooltip>

                                {!collapsed && (
                                    <Collapse in={groupOpen} timeout="auto" unmountOnExit>
                                        <List dense disablePadding>
                                            {item.children.map((child) => {
                                                const active = isActive(child.page);
                                                return (
                                                    <ListItemButton
                                                        key={child.page}
                                                        onClick={() => onNavigate(child.page)}
                                                        sx={{
                                                            mx: 1, ml: 2.5, my: 0.2, borderRadius: 2, py: 0.8,
                                                            backgroundColor: active ? "rgba(99,102,241,0.18)" : "transparent",
                                                            borderLeft: active ? "2px solid #6366f1" : "2px solid transparent",
                                                            "&:hover": { bgcolor: "rgba(99,102,241,0.1)", borderLeft: "2px solid rgba(99,102,241,0.4)" },
                                                        }}
                                                    >
                                                        <ListItemIcon sx={{ color: active ? "#818cf8" : "#64748b", minWidth: 32 }}>
                                                            {child.icon}
                                                        </ListItemIcon>
                                                        <ListItemText
                                                            primary={child.label}
                                                            primaryTypographyProps={{ fontSize: "0.85rem", fontWeight: active ? 700 : 400, color: active ? "#f8fafc" : "#94a3b8" }}
                                                        />
                                                    </ListItemButton>
                                                );
                                            })}
                                        </List>
                                    </Collapse>
                                )}
                            </React.Fragment>
                        );
                    })}
                </List>
            </Box>

            {/* Footer */}
            {!collapsed && (
                <>
                    <Divider sx={{ borderColor: "rgba(255,255,255,0.06)" }} />
                    <Box sx={{ px: 2, py: 1.5 }}>
                        <Typography variant="caption" sx={{ color: "#475569", fontSize: "0.72rem" }}>
                            OrderHub Admin v1.0
                        </Typography>
                    </Box>
                </>
            )}
        </Box>
    );
}
