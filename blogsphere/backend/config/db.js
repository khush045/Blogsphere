
import mongoose from "mongoose"
 
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log("MongoDB Connected ✅")
  } catch (error) {
    console.error("MongoDB Error:", error)
    // Retry after 5 seconds instead of exiting
    console.log("Retrying connection in 5 seconds...")
    setTimeout(connectDB, 5000)
  }
}
 
export default connectDB