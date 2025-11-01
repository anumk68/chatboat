// server.js
import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import Redis from "ioredis";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

/* -------------------------------------------------------
   ⚙️ Express + Socket.io Setup
------------------------------------------------------- */
const app = express();
app.use(cors());
app.use(express.json());

const http = createServer(app);
const io = new Server(http, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

/* -------------------------------------------------------
   🧠 Redis Connection (Laravel -> Node Bridge)
------------------------------------------------------- */
const redis = new Redis({
  host: process.env.REDIS_HOST || "127.0.0.1",
  port: process.env.REDIS_PORT || 6379,
  password:
    process.env.REDIS_PASSWORD === "null"
      ? undefined
      : process.env.REDIS_PASSWORD,
  retryStrategy: (times) => Math.min(times * 50, 2000),
});

redis.psubscribe("__laravel*__:*", (err) => {
  if (err) console.error("❌ Redis subscribe error:", err);
  else console.log("✅ Subscribed to Laravel Redis channels");
});

redis.on("pmessage", (pattern, channel, message) => {
  try {
    const payload = JSON.parse(message);
    io.emit(channel, payload);
  } catch (error) {
    console.error("⚠️ Invalid Redis message:", error);
  }
});

/* -------------------------------------------------------
   👥 Online Customers Management
------------------------------------------------------- */
const onlineCustomers = {}; // { chatbot_id: [ { temp_user_id, name, email } ] }

/* REST API (Optional) — for frontend to fetch initial list */
app.get("/online-customers/:chatbot_id", (req, res) => {
  const { chatbot_id } = req.params;
  const customers = onlineCustomers[chatbot_id] || [];
  res.json({ success: true, chatbot_id, online: customers });
});

/* -------------------------------------------------------
   🔌 Socket.io Realtime Logic
------------------------------------------------------- */
io.on("connection", (socket) => {
  console.log("🟢 Client connected:", socket.id);

  /* 🧩 Join specific chatbot room */
  socket.on("join_chatbot", ({ chatbot_id }) => {
    if (chatbot_id) {
      socket.join(chatbot_id);
      console.log(`📦 ${socket.id} joined chatbot room: ${chatbot_id}`);
    }
  });

  /* 🟢 Customer Online */
  socket.on("customer_online", (data) => {
    const { chatbot_id, temp_user_id, name, email } = data || {};
    if (!chatbot_id || !temp_user_id) return;

    if (!onlineCustomers[chatbot_id]) onlineCustomers[chatbot_id] = [];

    const exists = onlineCustomers[chatbot_id].some(
      (c) => c.temp_user_id === temp_user_id
    );

    if (!exists) {
      onlineCustomers[chatbot_id].push({ temp_user_id, name, email });
      console.log(`🟢 ${name || temp_user_id} is now online on ${chatbot_id}`);
    }

    // Notify all connected agents in this chatbot room
    io.to(chatbot_id).emit("customer_status_update", {
      chatbot_id,
      temp_user_id,
      name,
      email,
      status: "online",
      customers: onlineCustomers[chatbot_id],
    });
  });

  /* 🔴 Customer Offline */
  socket.on("customer_offline", (data) => {
    const { chatbot_id, temp_user_id } = data || {};
    if (!chatbot_id || !temp_user_id || !onlineCustomers[chatbot_id]) return;

    onlineCustomers[chatbot_id] = onlineCustomers[chatbot_id].filter(
      (c) => c.temp_user_id !== temp_user_id
    );

    console.log(`🔴 ${temp_user_id} went offline from ${chatbot_id}`);

    io.to(chatbot_id).emit("customer_status_update", {
      chatbot_id,
      temp_user_id,
      status: "offline",
      customers: onlineCustomers[chatbot_id],
    });
  });

  /* ⚠️ Handle Disconnect */
  socket.on("disconnect", () => {
    console.log("⚠️ Socket disconnected:", socket.id);
  });
});

/* -------------------------------------------------------
   🚀 Start Server
------------------------------------------------------- */
const PORT = process.env.PORT || 6001;
http.listen(PORT, () => {
  console.log(`🚀 Socket server running on port ${PORT}`);
});
