import fs from "fs";
import path from "path";
import { Order, OrderStatus } from "@/lib/types/product";
import { prisma } from "@/lib/prisma";

const DATA_DIR = path.join(process.cwd(), "data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");
const INITIAL_ORDERS_FILE = path.join(DATA_DIR, "initial-orders.json");

function hasValidDbUrl(): boolean {
  const url = process.env.DATABASE_URL;
  return Boolean(
    url &&
    !url.includes("placeholder") &&
    !url.includes("npg_placeholder") &&
    url.startsWith("postgresql://")
  );
}

function ensureLocalFileExists(): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    if (!fs.existsSync(ORDERS_FILE)) {
      if (fs.existsSync(INITIAL_ORDERS_FILE)) {
        const initialData = fs.readFileSync(INITIAL_ORDERS_FILE, "utf-8");
        fs.writeFileSync(ORDERS_FILE, initialData, "utf-8");
      } else {
        fs.writeFileSync(ORDERS_FILE, JSON.stringify([], null, 2), "utf-8");
      }
    }
  } catch (err) {
    console.error("Error ensuring local orders file exists:", err);
  }
}

function readLocalOrders(): Order[] {
  try {
    ensureLocalFileExists();
    if (fs.existsSync(ORDERS_FILE)) {
      const data = fs.readFileSync(ORDERS_FILE, "utf-8");
      return JSON.parse(data);
    }
    return [];
  } catch (err) {
    console.error("Error reading local orders file:", err);
    return [];
  }
}

function writeLocalOrders(orders: Order[]): void {
  try {
    ensureLocalFileExists();
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing local orders file:", err);
  }
}

function formatPrismaOrder(item: any): Order {
  let parsedItems = item.items;
  if (typeof parsedItems === "string") {
    try {
      parsedItems = JSON.parse(parsedItems);
    } catch {
      parsedItems = [];
    }
  }

  return {
    id: item.id,
    customerName: item.customerName,
    email: item.email,
    phone: item.phone,
    address: item.address,
    postalCode: item.postalCode,
    unitNumber: item.unitNumber || undefined,
    items: Array.isArray(parsedItems) ? parsedItems : [],
    subtotal: item.subtotal,
    shipping: item.shipping,
    total: item.total,
    status: item.status as OrderStatus,
    paymentMethod: item.paymentMethod || "stripe",
    stripeSessionId: item.stripeSessionId || undefined,
    trackingNumber: (item as any).trackingNumber || undefined,
    createdAt: item.createdAt ? new Date(item.createdAt).toISOString() : new Date().toISOString(),
    updatedAt: item.updatedAt ? new Date(item.updatedAt).toISOString() : undefined,
  };
}

export async function getOrders(): Promise<Order[]> {
  if (hasValidDbUrl()) {
    try {
      const dbOrders = await prisma.order.findMany({
        orderBy: { createdAt: "desc" },
      });
      if (dbOrders && dbOrders.length > 0) {
        return dbOrders.map(formatPrismaOrder);
      }
    } catch (err) {
      console.warn("Prisma getOrders failed, falling back to local JSON:", err);
    }
  }
  return readLocalOrders();
}

export async function getOrderById(id: string): Promise<Order | null> {
  if (hasValidDbUrl()) {
    try {
      const dbOrder = await prisma.order.findUnique({
        where: { id },
      });
      if (dbOrder) {
        return formatPrismaOrder(dbOrder);
      }
    } catch (err) {
      console.warn(`Prisma getOrderById (${id}) failed:`, err);
    }
  }

  const localOrders = readLocalOrders();
  return localOrders.find((o) => o.id === id) || null;
}

export async function createOrder(data: {
  id?: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  postalCode: string;
  unitNumber?: string;
  items: any[];
  subtotal: number;
  shipping: number;
  total: number;
  status?: OrderStatus;
  paymentMethod?: string;
  stripeSessionId?: string;
  trackingNumber?: string;
}): Promise<Order> {
  const generatedId = data.id || `DS-ORD-${Math.floor(100000 + Math.random() * 900000)}`;
  const now = new Date().toISOString();

  const newOrder: Order = {
    id: generatedId,
    customerName: data.customerName,
    email: data.email,
    phone: data.phone,
    address: data.address,
    postalCode: data.postalCode,
    unitNumber: data.unitNumber,
    items: data.items,
    subtotal: data.subtotal,
    shipping: data.shipping,
    total: data.total,
    status: data.status || "Paid",
    paymentMethod: data.paymentMethod || "stripe",
    stripeSessionId: data.stripeSessionId,
    trackingNumber: data.trackingNumber || "",
    createdAt: now,
  };

  if (hasValidDbUrl()) {
    try {
      const created = await prisma.order.create({
        data: {
          id: generatedId,
          customerName: data.customerName,
          email: data.email,
          phone: data.phone,
          address: data.address,
          postalCode: data.postalCode,
          unitNumber: data.unitNumber || null,
          items: data.items as any,
          subtotal: data.subtotal,
          shipping: data.shipping,
          total: data.total,
          status: data.status || "Paid",
          paymentMethod: data.paymentMethod || "stripe",
          stripeSessionId: data.stripeSessionId || null,
        },
      });
      
      // Also update local file for redundancy
      const local = readLocalOrders();
      writeLocalOrders([formatPrismaOrder(created), ...local.filter(o => o.id !== generatedId)]);
      return formatPrismaOrder(created);
    } catch (err) {
      console.warn("Prisma createOrder failed, falling back to local file:", err);
    }
  }

  // Local fallback
  const local = readLocalOrders();
  const updated = [newOrder, ...local.filter((o) => o.id !== generatedId)];
  writeLocalOrders(updated);
  return newOrder;
}

export async function updateOrderStatus(
  id: string,
  status: OrderStatus,
  trackingNumber?: string
): Promise<Order | null> {
  let updatedOrder: Order | null = null;

  if (hasValidDbUrl()) {
    try {
      const updated = await prisma.order.update({
        where: { id },
        data: {
          status,
        },
      });
      updatedOrder = formatPrismaOrder(updated);
    } catch (err) {
      console.warn(`Prisma updateOrderStatus (${id}) failed:`, err);
    }
  }

  // Update local file
  const local = readLocalOrders();
  const index = local.findIndex((o) => o.id === id);
  if (index !== -1) {
    local[index] = {
      ...local[index],
      status,
      trackingNumber: trackingNumber !== undefined ? trackingNumber : local[index].trackingNumber,
      updatedAt: new Date().toISOString(),
    };
    writeLocalOrders(local);
    if (!updatedOrder) {
      updatedOrder = local[index];
    }
  }

  return updatedOrder;
}

export async function deleteOrder(id: string): Promise<boolean> {
  let success = false;

  if (hasValidDbUrl()) {
    try {
      await prisma.order.delete({
        where: { id },
      });
      success = true;
    } catch (err) {
      console.warn(`Prisma deleteOrder (${id}) failed:`, err);
    }
  }

  const local = readLocalOrders();
  const filtered = local.filter((o) => o.id !== id);
  if (filtered.length !== local.length) {
    writeLocalOrders(filtered);
    success = true;
  }

  return success;
}
