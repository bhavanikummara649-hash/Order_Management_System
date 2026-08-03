import { useState, useCallback } from "react";

// ─── Sample Payment Data ──────────────────────────────────────────────────────
const PAYMENT_METHODS = ["Cash on Delivery", "Credit Card", "Debit Card", "UPI", "Net Banking", "Wallet"];
const PAYMENT_STATUSES = ["Paid", "Pending", "Failed", "Refunded"];

function genSamplePayments() {
    const customers = [
        "Alice Johnson", "Bob Smith", "Carol White", "David Brown", "Eva Martinez",
        "Frank Lee", "Grace Kim", "Henry Wilson", "Iris Chen", "Jack Taylor",
    ];
    const payments = [];
    for (let i = 1; i <= 30; i++) {
        const status = PAYMENT_STATUSES[Math.floor(Math.random() * PAYMENT_STATUSES.length)];
        const method = PAYMENT_METHODS[Math.floor(Math.random() * PAYMENT_METHODS.length)];
        const amount = parseFloat((Math.random() * 1500 + 50).toFixed(2));
        const date = new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000);
        payments.push({
            id: `PAY-${String(i).padStart(4, "0")}`,
            orderId: `ORD-${String(Math.floor(Math.random() * 900) + 100).padStart(4, "0")}`,
            customerName: customers[i % customers.length],
            paymentMethod: method,
            amount,
            status,
            paymentDate: date.toISOString(),
        });
    }
    return payments;
}

const LS_KEY = "orderhub_payments";

function loadPayments() {
    try {
        const raw = localStorage.getItem(LS_KEY);
        return raw ? JSON.parse(raw) : genSamplePayments();
    } catch {
        return genSamplePayments();
    }
}

function savePayments(payments) {
    localStorage.setItem(LS_KEY, JSON.stringify(payments));
}

export function usePaymentStore() {
    const [payments, setPayments] = useState(loadPayments);

    const addPayment = useCallback((data) => {
        const newPayment = {
            ...data,
            id: `PAY-${Date.now().toString(36).toUpperCase()}`,
            paymentDate: new Date().toISOString(),
        };
        setPayments(prev => {
            const next = [newPayment, ...prev];
            savePayments(next);
            return next;
        });
        return newPayment;
    }, []);

    const updatePaymentStatus = useCallback((id, status) => {
        setPayments(prev => {
            const next = prev.map(p => p.id === id ? { ...p, status } : p);
            savePayments(next);
            return next;
        });
    }, []);

    const getStats = useCallback(() => {
        const total = payments.length;
        const totalAmount = payments.reduce((s, p) => s + p.amount, 0);
        const paidAmount = payments.filter(p => p.status === "Paid").reduce((s, p) => s + p.amount, 0);
        const pendingAmount = payments.filter(p => p.status === "Pending").reduce((s, p) => s + p.amount, 0);
        const failedCount = payments.filter(p => p.status === "Failed").length;
        const refundedAmount = payments.filter(p => p.status === "Refunded").reduce((s, p) => s + p.amount, 0);
        return { total, totalAmount, paidAmount, pendingAmount, failedCount, refundedAmount };
    }, [payments]);

    return { payments, addPayment, updatePaymentStatus, getStats };
}
