import mongoose from "mongoose";

const connectDB = async() => {
  try {
    mongoose.connection.on('connected', () => console.log('Role Models Connected'))
    await mongoose.connect(`${process.env.MONGODB_URL}/Role Modes`)
  } catch (error) {
   console.log(error.message) 
  }
  
}

export default connectDB