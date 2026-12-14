import mongoose from "mongoose";
import dns from "dns"; // Node.js ka built-in DNS module

type ConnectionObject = {
    isConnected?: number
}

const connection: ConnectionObject = {}

async function dbConnect(): Promise<void> {
    // Google ke public DNS servers set karein taake MongoDB Atlas ka address resolve ho sake
    dns.setServers(['8.8.8.8', '8.8.4.4']);

    // Agar pehle se connected hai toh dobara connect mat karo
    if (connection.isConnected) {
        console.log("Already connected to database");
        return
    }
    
    try {
        const db = await mongoose.connect(process.env.MONGODB_URI || '', {})
        connection.isConnected = db.connections[0].readyState
        console.log("DB Connected successfully");
    } catch (error) {
        console.log('Database connection failed', error);
        throw new Error("Failed to connect to database"); 
    }
}

export default dbConnect;