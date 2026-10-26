"use client";

import React, { useState } from "react";
import { 
  Search, 
  RefreshCw, 
  Package, 
  Truck, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Eye, 
  Trash2, 
  Copy, 
  Check, 
  Phone, 
  Mail, 
  MapPin, 
  ExternalLink, 
  DollarSign, 
  Filter, 
  ChevronRight,
  MessageCircle,
  X,
  CreditCard
} from "lucide-react";
import { Order, OrderStatus } from "@/lib/types/product";

interface OrdersTabProps {
  orders: Order[];
  loading: boolean;
  onRefresh: () => void;
  onUpdateStatus: (orderId: string, status: OrderStatus, trackingNumber?: string) => Promise<void>;
  onDeleteOrder: (orderId: string) => Promise<void>;
  showToast: (msg: string) => void;
}

export default function OrdersTab({
  orders,
  loading,
  onRefresh,
  onUpdateStatus,
  onDeleteOrder,
  showToast,
}: OrdersTabProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [trackingInput, setTrackingInput] = useState("");
  const [copiedAddress, setCopiedAddress] = useState(false);

  // Status badge styling helper
  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case "Paid":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Processing":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "Shipped":
        return "bg-purple-50 text-purple-700 border-purple-200";
      case "Delivered":
        return "bg-teal-50 text-teal-700 border-teal-200";
      case "Pending":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "Cancelled":
        return "bg-rose-50 text-rose-700 border-rose-200";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  // Status icon helper
  const getStatusIcon = (status: OrderStatus) => {
    switch (status) {
      case "Paid":
      case "Delivered":
        return <CheckCircle2 size={12} className="text-emerald-600" />;
      case "Processing":
        return <Package size={12} className="text-blue-600" />;
      case "Shipped":
        return <Truck size={12} className="text-purple-600" />;
      case "Pending":
        return <Clock size={12} className="text-amber-600" />;
      case "Cancelled":
        return <AlertCircle size={12} className="text-rose-600" />;
    }
  };

  // Filtered orders
  const filteredOrders = orders.filter((order) => {
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      order.id.toLowerCase().includes(q) ||
      order.customerName.toLowerCase().includes(q) ||
      order.email.toLowerCase().includes(q) ||
      order.phone.toLowerCase().includes(q) ||
      order.address.toLowerCase().includes(q) ||
      order.postalCode.toLowerCase().includes(q) ||
      (order.trackingNumber && order.trackingNumber.toLowerCase().includes(q));

    const matchesStatus =
      selectedStatus === "All" || order.status.toLowerCase() === selectedStatus.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  // KPI Calculations
  const totalRevenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + (o.total || 0), 0);

  const pendingCount = orders.filter(
    (o) => o.status === "Pending" || o.status === "Processing" || o.status === "Paid"
  ).length;

  const deliveredCount = orders.filter((o) => o.status === "Delivered").length;

  // Quick Status change from dropdown
  const handleQuickStatusChange = async (orderId: string, newStatus: OrderStatus) => {
    try {
      setUpdatingId(orderId);
      await onUpdateStatus(orderId, newStatus);
      showToast(`Order ${orderId} updated to ${newStatus}`);
    } catch (err) {
      showToast("Failed to update status");
    } finally {
      setUpdatingId(null);
    }
  };

  // Open Details Modal
  const openDetails = (order: Order) => {
    setSelectedOrder(order);
    setTrackingInput(order.trackingNumber || "");
    setIsDetailModalOpen(true);
    setCopiedAddress(false);
  };

  // Copy full dispatch address to clipboard
  const copyAddress = (order: Order) => {
    const text = `${order.customerName} | ${order.phone}\n${order.address} ${order.unitNumber || ""}\nSingapore ${order.postalCode}`;
    navigator.clipboard.writeText(text);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
    showToast("Courier delivery address copied to clipboard!");
  };

  // Save Tracking Number from modal
  const saveTrackingNumber = async () => {
    if (!selectedOrder) return;
    try {
      setUpdatingId(selectedOrder.id);
      await onUpdateStatus(selectedOrder.id, selectedOrder.status, trackingInput.trim());
      setSelectedOrder({ ...selectedOrder, trackingNumber: trackingInput.trim() });
      showToast("Courier tracking number saved!");
    } catch (err) {
      showToast("Failed to update tracking");
    } finally {
      setUpdatingId(null);
    }
  };

  // WhatsApp quick link
  const getWhatsAppLink = (order: Order) => {
    const cleanPhone = order.phone.replace(/[^0-9]/g, "");
    const msg = encodeURIComponent(
      `Hello ${order.customerName}! This is DreamSkates Academy regarding your order #${order.id}. ` +
      (order.trackingNumber ? `Your courier tracking number is ${order.trackingNumber}.` : `Your order status is: ${order.status}.`)
    );
    return `https://wa.me/${cleanPhone}?text=${msg}`;
  };

  return (
    <div className="space-y-6">
      {/* KPI METRICS ROW */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">
            Total Orders
          </span>
          <span className="text-2xl font-black text-slate-900">{orders.length}</span>
          <span className="text-[11px] text-blue-600 font-bold block mt-1">Recorded in store</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">
            Gross Sales (SGD)
          </span>
          <span className="text-2xl font-black text-emerald-600">${totalRevenue.toFixed(2)}</span>
          <span className="text-[11px] text-emerald-700 font-bold block mt-1">Non-cancelled volume</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">
            Pending / Fulfillment
          </span>
          <span className="text-2xl font-black text-amber-600">{pendingCount}</span>
          <span className="text-[11px] text-amber-700 font-bold block mt-1">Requires dispatch/packing</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-1">
            Delivered
          </span>
          <span className="text-2xl font-black text-teal-600">{deliveredCount}</span>
          <span className="text-[11px] text-teal-700 font-bold block mt-1">Completed shipments</span>
        </div>
      </div>

      {/* SEARCH & FILTER CONTROLS */}
      <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by order ID, customer name, phone, address, tracking..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
          />
        </div>

        {/* Status Filters & Refresh */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-2xl text-xs shrink-0">
            {["All", "Paid", "Processing", "Shipped", "Delivered", "Pending"].map((status) => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`px-3 py-1.5 rounded-xl font-bold uppercase text-[10px] tracking-wider transition-all cursor-pointer ${
                  selectedStatus.toLowerCase() === status.toLowerCase()
                    ? "bg-white text-blue-600 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <button
            onClick={onRefresh}
            disabled={loading}
            className="p-2.5 rounded-2xl border border-slate-200 hover:bg-slate-50 text-slate-600 transition-all cursor-pointer disabled:opacity-50 shrink-0"
            title="Refresh Orders"
          >
            <RefreshCw size={15} className={loading ? "animate-spin text-blue-600" : ""} />
          </button>
        </div>
      </div>

      {/* ORDERS TABLE */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {loading && orders.length === 0 ? (
          <div className="p-12 text-center text-slate-400">
            <RefreshCw size={24} className="animate-spin mx-auto mb-3 text-blue-600" />
            <p className="text-xs font-bold uppercase tracking-wider">Loading Customer Orders...</p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="p-12 text-center text-slate-400 space-y-2">
            <Package size={36} className="mx-auto text-slate-300 stroke-1" />
            <h3 className="text-base font-bold text-slate-700">No Orders Found</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              {searchQuery || selectedStatus !== "All"
                ? "Try adjusting your search query or status filter."
                : "No customer orders have been placed yet. Orders made on the skate shop checkout will automatically appear here."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/70 text-[10px] font-black uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-4">Order ID &amp; Date</th>
                  <th className="py-3.5 px-4">Customer Details</th>
                  <th className="py-3.5 px-4">Equipment Items</th>
                  <th className="py-3.5 px-4">Total Amount</th>
                  <th className="py-3.5 px-4">Status &amp; Fulfillment</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredOrders.map((order) => {
                  const dateStr = order.createdAt
                    ? new Date(order.createdAt).toLocaleDateString("en-SG", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : "Recent";

                  return (
                    <tr key={order.id} className="hover:bg-slate-50/70 transition-colors">
                      {/* Order ID & Date */}
                      <td className="py-4 px-4 align-top">
                        <span className="font-mono font-black text-blue-600 text-xs block">
                          {order.id}
                        </span>
                        <span className="text-[11px] text-slate-400 block mt-0.5">{dateStr}</span>
                        {order.stripeSessionId ? (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-indigo-50 text-indigo-700 mt-1">
                            <CreditCard size={10} /> Stripe Live
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-slate-100 text-slate-600 mt-1">
                            Test Checkout
                          </span>
                        )}
                      </td>

                      {/* Customer Info */}
                      <td className="py-4 px-4 align-top">
                        <strong className="text-slate-900 font-bold block">{order.customerName}</strong>
                        <div className="flex items-center gap-1.5 text-slate-500 text-[11px] mt-0.5">
                          <Phone size={11} className="text-slate-400 shrink-0" />
                          <span>{order.phone}</span>
                          <a
                            href={getWhatsAppLink(order)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-emerald-600 hover:text-emerald-700 ml-1"
                            title="Chat on WhatsApp"
                          >
                            <MessageCircle size={12} />
                          </a>
                        </div>
                        <div className="flex items-center gap-1 text-slate-400 text-[11px] mt-0.5">
                          <Mail size={11} className="text-slate-400 shrink-0" />
                          <span className="truncate max-w-[160px]">{order.email}</span>
                        </div>
                        <div className="flex items-start gap-1 text-slate-500 text-[10px] mt-1">
                          <MapPin size={11} className="text-slate-400 shrink-0 mt-0.5" />
                          <span className="truncate max-w-[200px]">
                            {order.address} {order.unitNumber ? `${order.unitNumber}, ` : ""}SG {order.postalCode}
                          </span>
                        </div>
                      </td>

                      {/* Items Preview */}
                      <td className="py-4 px-4 align-top">
                        <div className="space-y-1.5">
                          {order.items?.map((item, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                              {item.image && (
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-7 h-7 rounded-lg object-cover bg-slate-100 border border-slate-200 shrink-0"
                                />
                              )}
                              <div className="leading-tight">
                                <span className="font-bold text-slate-800 text-[11px] line-clamp-1">
                                  {item.quantity}x {item.name}
                                </span>
                                {(item.selectedSize || item.selectedColor) && (
                                  <span className="text-[10px] text-slate-400 block">
                                    {[item.selectedSize, item.selectedColor].filter(Boolean).join(" · ")}
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </td>

                      {/* Total */}
                      <td className="py-4 px-4 align-top">
                        <span className="font-black text-slate-900 text-sm block">
                          ${order.total.toFixed(2)} SGD
                        </span>
                        <span className="text-[10px] text-slate-400 block mt-0.5">
                          Subtotal: ${order.subtotal.toFixed(2)} | Ship: ${order.shipping.toFixed(2)}
                        </span>
                      </td>

                      {/* Status Dropdown */}
                      <td className="py-4 px-4 align-top">
                        <div className="space-y-1.5">
                          <div className="relative inline-block">
                            <select
                              value={order.status}
                              disabled={updatingId === order.id}
                              onChange={(e) =>
                                handleQuickStatusChange(order.id, e.target.value as OrderStatus)
                              }
                              className={`text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border cursor-pointer focus:outline-none transition-all ${getStatusBadge(
                                order.status
                              )}`}
                            >
                              <option value="Paid">Paid</option>
                              <option value="Processing">Processing</option>
                              <option value="Shipped">Shipped</option>
                              <option value="Delivered">Delivered</option>
                              <option value="Pending">Pending</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          </div>

                          {order.trackingNumber ? (
                            <div className="text-[10px] font-mono text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200 inline-block">
                              🚚 {order.trackingNumber}
                            </div>
                          ) : (
                            <span className="text-[10px] text-slate-400 block italic">No tracking</span>
                          )}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-4 align-top text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => openDetails(order)}
                            className="p-2 rounded-xl text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
                            title="View Full Order Details"
                          >
                            <Eye size={16} />
                          </button>

                          <button
                            onClick={() => copyAddress(order)}
                            className="p-2 rounded-xl text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 transition-colors cursor-pointer"
                            title="Copy Courier Delivery Address"
                          >
                            <Copy size={15} />
                          </button>

                          <button
                            onClick={() => {
                              if (confirm(`Are you sure you want to delete order ${order.id}?`)) {
                                onDeleteOrder(order.id);
                              }
                            }}
                            className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                            title="Delete Order"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ORDER DETAILS MODAL */}
      {isDetailModalOpen && selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-150">
            {/* Header */}
            <div className="flex items-start justify-between border-b border-slate-100 pb-4 mb-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-black text-blue-600 font-mono tracking-wider">
                    {selectedOrder.id}
                  </span>
                  <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border ${getStatusBadge(selectedOrder.status)}`}>
                    {selectedOrder.status}
                  </span>
                </div>
                <h3 className="text-xl font-black text-slate-900 uppercase italic">
                  Order Details &amp; Fulfillment
                </h3>
              </div>
              <button
                onClick={() => setIsDetailModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-6">
              {/* Customer & Shipping Section */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                    Recipient &amp; Delivery Destination
                  </span>
                  <button
                    onClick={() => copyAddress(selectedOrder)}
                    className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
                  >
                    {copiedAddress ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                    <span>{copiedAddress ? "Copied!" : "Copy Courier Address"}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Customer Name</span>
                    <strong className="text-slate-900 font-bold text-sm">{selectedOrder.customerName}</strong>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-slate-600">{selectedOrder.phone}</span>
                      <a
                        href={getWhatsAppLink(selectedOrder)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 hover:text-emerald-700"
                      >
                        <MessageCircle size={13} />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                    <div className="text-slate-500 text-[11px] mt-0.5">{selectedOrder.email}</div>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[10px]">Doorstep Address</span>
                    <div className="font-medium text-slate-800 leading-snug">
                      {selectedOrder.address}
                      {selectedOrder.unitNumber && <span>, {selectedOrder.unitNumber}</span>}
                    </div>
                    <div className="font-bold text-blue-600 text-xs mt-0.5">
                      Singapore {selectedOrder.postalCode}
                    </div>
                  </div>
                </div>
              </div>

              {/* Items Table */}
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block mb-2">
                  Purchased Items ({selectedOrder.items?.length || 0})
                </span>
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
                  {selectedOrder.items?.map((item, idx) => (
                    <div key={idx} className="p-3.5 flex items-center justify-between gap-4 bg-white hover:bg-slate-50/50">
                      <div className="flex items-center gap-3">
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-12 h-12 rounded-xl object-cover border border-slate-200 bg-slate-50 shrink-0"
                          />
                        )}
                        <div>
                          <div className="font-bold text-slate-900 text-xs">{item.name}</div>
                          <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                            {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                            {item.selectedColor && <span>Color: {item.selectedColor}</span>}
                            <span className="font-bold text-blue-600">Qty: {item.quantity}</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="font-black text-slate-900 text-xs">
                          ${(item.price * item.quantity).toFixed(2)}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          ${item.price.toFixed(2)} each
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Summary Rows */}
                  <div className="p-4 bg-slate-50/70 space-y-1.5 text-xs">
                    <div className="flex justify-between text-slate-600">
                      <span>Subtotal</span>
                      <span>${selectedOrder.subtotal.toFixed(2)} SGD</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Courier Delivery (Singapore)</span>
                      <span>${selectedOrder.shipping.toFixed(2)} SGD</span>
                    </div>
                    <div className="flex justify-between font-black text-slate-900 text-sm pt-2 border-t border-slate-200">
                      <span>Grand Total</span>
                      <span className="text-blue-600">${selectedOrder.total.toFixed(2)} SGD</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Courier Tracking & Status Update */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
                  Courier Tracking &amp; Status Management
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Order Status
                    </label>
                    <select
                      value={selectedOrder.status}
                      onChange={(e) => {
                        const newStatus = e.target.value as OrderStatus;
                        handleQuickStatusChange(selectedOrder.id, newStatus);
                        setSelectedOrder({ ...selectedOrder, status: newStatus });
                      }}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-bold text-slate-800"
                    >
                      <option value="Paid">Paid (Ready for Packing)</option>
                      <option value="Processing">Processing (Inspecting Gear)</option>
                      <option value="Shipped">Shipped (Dispatched with Courier)</option>
                      <option value="Delivered">Delivered (Completed)</option>
                      <option value="Pending">Pending</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Tracking Number (Ninja Van / J&amp;T / SingPost)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="e.g. SG-NINJA-992140"
                        value={trackingInput}
                        onChange={(e) => setTrackingInput(e.target.value)}
                        className="flex-1 px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-mono font-medium"
                      />
                      <button
                        onClick={saveTrackingNumber}
                        disabled={updatingId === selectedOrder.id}
                        className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold uppercase transition-all cursor-pointer"
                      >
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp Customer Action */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <a
                  href={getWhatsAppLink(selectedOrder)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
                >
                  <MessageCircle size={15} />
                  <span>Send WhatsApp Update to Customer</span>
                </a>

                <button
                  onClick={() => setIsDetailModalOpen(false)}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs uppercase hover:bg-slate-50 transition-all cursor-pointer"
                >
                  Close Details
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
