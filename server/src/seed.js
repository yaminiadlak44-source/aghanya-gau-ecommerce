import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import Product from "./models/Product.js";
import User from "./models/User.js";
dotenv.config();
await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/aghanya_gau");
const products = [
 ["गोबर के कंडे","Cow Dung Cakes","Traditional, eco-friendly fuel for havan and daily rituals.","Gau Pooja",50,"https://images.unsplash.com/photo-1603905179139-d6a7f2f9a6b2?w=900"],
 ["धूपबत्ती","Dhoop Batti","Natural dhoop for a peaceful and fragrant home.","Pooja Essentials",80,"https://images.unsplash.com/photo-1603006905003-be475563bc59?w=900"],
 ["अगरबत्ती","Agarbatti","A gentle fragrance for your daily prayer routine.","Pooja Essentials",60,"https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?w=900"],
 ["मच्छर अगरबत्ती","Mosquito Agarbatti","A traditional herbal-style mosquito incense product.","Pooja Essentials",90,"https://images.unsplash.com/photo-1603006905003-be475563bc59?w=900"],
 ["जैविक खाद","Organic Manure","Cow-dung based organic manure for gardens and plants.","Organic Farming",120,"https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900"],
 ["गोमूत्र अर्क","Gomutra Ark","Traditional distillate product. Use only as directed on the label.","Gau Products",150,"https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=900"],
 ["प्राकृतिक क्लीनर","Natural Cleaner","A home-cleaning product inspired by traditional ingredients.","Home Care",110,"https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=900"],
 ["पूजा सामग्री किट","Pooja Samagri Kit","A convenient kit for everyday religious rituals.","Pooja Essentials",200,"https://images.unsplash.com/photo-1604608672516-8c9c7f4a1f6d?w=900"]
].map((p,i)=>({name:p[1],nameHi:p[0],description:p[2],category:p[3],price:p[4],image:p[5],featured:i<4,stock:40}));
await Product.deleteMany({});
await Product.insertMany(products);
let admin = await User.findOne({email:"admin@aghanya.in"});
if (!admin) await User.create({name:"Aghanya Admin",email:"admin@aghanya.in",password:await bcrypt.hash("Admin@123",12),role:"admin"});
console.log("Seed complete: products and demo admin ready.");
await mongoose.disconnect();
