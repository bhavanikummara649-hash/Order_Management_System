import React from "react";
import { Grid, Paper, Typography, Box, Skeleton, Chip, LinearProgress } from "@mui/material";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import CancelIcon from "@mui/icons-material/Cancel";

export default function DashboardStats({ stats, loading }) {
    const totalOrders = stats ? stats.totalOrders : 0;
    const totalRevenue = stats ? Number(stats.totalRevenue || 0) : 0;
    const pending = stats ? stats.pending : 0;
    const processing = stats ? stats.processing : 0;
    const completed = stats ? stats.completed : 0;
    const cancelled = stats ? stats.cancelled : 0;

    const cards = [
        {
            title: "Total Revenue",
            value: `$${totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
            subtitle: "Gross order volume",
            icon: <AttachMoneyIcon sx={{ fontSize: 28, color: "#10b981" }} />,
            iconBg: "rgba(16, 185, 129, 0.12)",
            topAccent: "#10b981",
            badge: "+12.4%",
            badgeColor: "success"
        },
        {
            title: "Total Orders",
            value: totalOrders,
            subtitle: "Lifetime processed orders",
            icon: <ShoppingBagIcon sx={{ fontSize: 26, color: "#6366f1" }} />,
            iconBg: "rgba(99, 102, 241, 0.12)",
            topAccent: "#6366f1",
            badge: "Live",
            badgeColor: "primary"
        },
        {
            title: "Pending Orders",
            value: pending,
            subtitle: "Awaiting fulfillment",
            icon: <HourglassEmptyIcon sx={{ fontSize: 26, color: "#f59e0b" }} />,
            iconBg: "rgba(245, 158, 11, 0.12)",
            topAccent: "#f59e0b",
            badge: pending > 0 ? "Action Needed" : "Clear",
            badgeColor: pending > 0 ? "warning" : "default"
        },
        {
            title: "Completed Orders",
            value: completed,
            subtitle: "Successfully delivered",
            icon: <CheckCircleIcon sx={{ fontSize: 26, color: "#059669" }} />,
            iconBg: "rgba(16, 185, 129, 0.12)",
            topAccent: "#059669",
            badge: `${totalOrders > 0 ? Math.round((completed / totalOrders) * 100) : 0}% Rate`,
            badgeColor: "success"
        }
    ];

    return (
        <Box sx={{ mb: 4 }}>
            {/* Primary KPI Metric Cards Grid */}
            <Grid container spacing={3}>
                {cards.map((card, idx) => (
                    <Grid item xs={12} sm={6} md={3} key={idx}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 2.8,
                                borderRadius: 3.5,
                                backgroundColor: "rgba(15, 23, 42, 0.68)",
                                backdropFilter: "blur(16px) saturate(180%)",
                                border: "1px solid rgba(255, 255, 255, 0.1)",
                                borderTop: `4px solid ${card.topAccent}`,
                                boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
                                transition: "all 0.25s ease-in-out",
                                position: "relative",
                                overflow: "hidden",
                                "&:hover": {
                                    transform: "translateY(-4px)",
                                    boxShadow: "0 12px 28px rgba(0, 0, 0, 0.5)",
                                    borderColor: card.topAccent
                                }
                            }}
                        >
                            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                                <Box>
                                    <Typography variant="body2" sx={{ color: "#94a3b8", fontWeight: 700, fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                                        {card.title}
                                    </Typography>
                                    <Typography variant="caption" sx={{ color: "#64748b", display: "block", mt: 0.2 }}>
                                        {card.subtitle}
                                    </Typography>
                                </Box>

                                <Box
                                    sx={{
                                        p: 1.2,
                                        borderRadius: 2.5,
                                        backgroundColor: card.iconBg,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center"
                                    }}
                                >
                                    {card.icon}
                                </Box>
                            </Box>

                            {loading ? (
                                <Skeleton variant="rectangular" height={36} width="70%" sx={{ borderRadius: 1 }} />
                            ) : (
                                <Box sx={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", mt: 1 }}>
                                    <Typography variant="h4" sx={{ fontWeight: 800, color: "#f8fafc", letterSpacing: "-0.5px" }}>
                                        {card.value}
                                    </Typography>
                                    <Chip
                                        label={card.badge}
                                        color={card.badgeColor}
                                        size="small"
                                        variant="soft"
                                        sx={{
                                            fontWeight: 700,
                                            fontSize: "0.72rem",
                                            height: 22,
                                            borderRadius: 1.5
                                        }}
                                    />
                                </Box>
                            )}
                        </Paper>
                    </Grid>
                ))}
            </Grid>

            {/* Secondary Status Breakdown Bar */}
            <Paper
                elevation={0}
                sx={{
                    mt: 2.5,
                    p: 2,
                    px: 3,
                    borderRadius: 3,
                    backgroundColor: "rgba(15, 23, 42, 0.68)",
                    backdropFilter: "blur(16px) saturate(180%)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 2
                }}
            >
                <Typography variant="body2" sx={{ fontWeight: 700, color: "#f8fafc", display: "flex", alignItems: "center", gap: 1 }}>
                    <TrendingUpIcon sx={{ color: "#6366f1", fontSize: 20 }} /> Status Breakdown
                </Typography>

                <Box sx={{ display: "flex", alignItems: "center", gap: 3, flexWrap: "wrap" }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Box sx={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#f59e0b" }} />
                        <Typography variant="body2" sx={{ color: "#cbd5e1", fontWeight: 600 }}>
                            Pending: <strong style={{ color: "#f8fafc" }}>{pending}</strong>
                        </Typography>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Box sx={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#6366f1" }} />
                        <Typography variant="body2" sx={{ color: "#cbd5e1", fontWeight: 600 }}>
                            Processing: <strong style={{ color: "#f8fafc" }}>{processing}</strong>
                        </Typography>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Box sx={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#10b981" }} />
                        <Typography variant="body2" sx={{ color: "#cbd5e1", fontWeight: 600 }}>
                            Completed: <strong style={{ color: "#f8fafc" }}>{completed}</strong>
                        </Typography>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Box sx={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#ef4444" }} />
                        <Typography variant="body2" sx={{ color: "#cbd5e1", fontWeight: 600 }}>
                            Cancelled: <strong style={{ color: "#f8fafc" }}>{cancelled}</strong>
                        </Typography>
                    </Box>
                </Box>
            </Paper>
        </Box>
    );
}
