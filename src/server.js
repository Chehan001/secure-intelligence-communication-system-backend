const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const http = require('http');
const { Server } = require('socket.io');

const { connectDB } = require('./config/db');
const { connectRedis } = require('./config/redis');
const { initStorage } = require('./config/storage');
const zeroTrustMiddleware = require('./middlewares/zeroTrust.middleware');
const authRoutes = require('./modules/auth/auth.routes');
const fileRoutes = require('./modules/files/file.routes');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: "*", methods: ["GET", "POST"] }
});

const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());
app.use(zeroTrustMiddleware);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/files', fileRoutes);

// Activity Tracking & WebRTC Signaling
const activeOfficers = new Map(); // officerId -> socketId

io.on('connection', (socket) => {
    console.log('[SECURE-INTEL-SHARE] WebSocket connection established:', socket.id);

    // Register active officer for monitoring
    socket.on('register_officer', (officerId) => {
        activeOfficers.set(officerId, socket.id);
        console.log(`[MONITORING] Officer registered for live feed: ${officerId}`);
        io.emit('active_list_update', Array.from(activeOfficers.keys()));
    });

    // WebRTC Signaling: Forward signals between Admin and Officer
    socket.on('signal_to_officer', ({ toId, signal }) => {
        const targetSocketId = activeOfficers.get(toId);
        if (targetSocketId) {
            io.to(targetSocketId).emit('signal_received', { fromId: socket.id, signal });
        }
    });

    socket.on('signal_to_admin', ({ toSocketId, signal }) => {
        io.to(toSocketId).emit('signal_received', { signal });
    });

    socket.on('disconnect', () => {
        for (let [id, sId] of activeOfficers.entries()) {
            if (sId === socket.id) {
                activeOfficers.delete(id);
                console.log(`[MONITORING] Officer went offline: ${id}`);
                io.emit('active_list_update', Array.from(activeOfficers.keys()));
                break;
            }
        }
    });
});

// Start Server
const startServer = async () => {
    try {
        await connectDB();
        await connectRedis();
        await initStorage();

        server.listen(PORT, () => {
            console.log(`[SECURE-INTEL-SHARE] Server running on port ${PORT}`);
        });
    } catch (err) {
        console.error('Failed to start server:', err);
    }
};

startServer();
