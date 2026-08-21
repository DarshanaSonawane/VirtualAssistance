import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URL); 
        console.log(`mongoose connected on ${conn.connection.host}`); 
    } catch (error) {
        console.log(`mongoose connection failed`);
        console.log(error);
        process.exit(1);
}
}

export default connectDB;