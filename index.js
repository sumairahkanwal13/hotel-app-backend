const express = require("express");
const app = express();
const cors = require("cors");

const { initializeDatabase } = require("./DB/DB.Connect");
const Hotel = require("./models/hotels.models");

app.use(express.json());
initializeDatabase();


const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};

app.use(cors(corsOptions));

// 1. Create a new hotel.
async function createHotel(newHotel){
   try{
   const hotel = new Hotel(newHotel)
   const saveHotel = await hotel.save()
   return saveHotel
   }catch(error){
    console.log(error)
   }
}

app.post("/hotels", async(req, res) => {
    try{
    const newHotels = await createHotel(req.body)
    res.status(201).json({message: "Hotel added successfully.", hote: newHotels})
    }catch(error){
        res.status(500).json({error: "Failed to add hotel."})
    }
})

// 2. Read all hotels
async function readAllHotels() {
    try{
     const allHotels = await Hotel.find()
     return allHotels
    }catch(error){
        console.log(error)
    }
}
app.get("/hotels", async(req, res) => {
    try{
      const hotel = await readAllHotels()
      if(hotel.length > 0){
        res.json(hotel)
      }else{
        res.status(404).json({error: "Hotel not found."})
      }
    }catch(response){
        res.status(500).json({error: "Failed to fetch hotel."})
    }
})

//3. Get hotel by name
async function readHotelByName(hotelName) {
  try {
    const hotelByName = await Hotel.findOne({ name: hotelName });
    return hotelByName;
  } catch (error) {
    console.log(error);
  }
}

app.get("/hotels/name/:hotelName", async (req, res) => {
  try {
    const hotel = await readHotelByName(req.params.hotelName);
    if (hotel) {
      res.json(hotel);
    } else {
      res.status(404).json({ error: "Hotel not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch hotel" });
  }
});

//4. Get hotels by category
async function readHotelsByCategory(category) {
  try {
    const hotelsByCategory = await Hotel.find({ category });
    return hotelsByCategory;
  } catch (error) {
    console.log(error);
  }
}

app.get("/hotels/category/:category", async (req, res) => {
  try {
    const hotels = await readHotelsByCategory(req.params.category);
    if (hotels.length > 0) {
      res.json(hotels);
    } else {
      res.status(404).json({ error: "No hotels found in this category." });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch hotels by category" });
  }
});

//5. Get hotel by phone number
async function readHotelByPhone(phoneNumber) {
  try {
    const hotelByPhone = await Hotels.findOne({ phoneNumber });
    return hotelByPhone;
  } catch (error) {
    console.log(error);
  }
}

app.get("/hotels/phone/:phoneNumber", async (req, res) => {
  try {
    const hotel = await readHotelByPhone(req.params.phoneNumber);
    if (hotel) {
      res.json(hotel);
    } else {
      res.status(404).json({ error: "Hotel not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch hotel by phone number" });
  }
});

// Delete Hotel
async function deleteHotel(hotelId){
    try{
    const deletedHotel = await Hotel.findByIdAndDelete(hotelId)
    return deletedHotel
    }catch(error){
        console.log(error)
    }
}
app.delete("/hotels/:hotelId", async(req, res) => {
    try{
     const deletedHotel = await deleteHotel(req.params.hotelId)
     if(deletedHotel){
        res.status(200).json({message: "Hotel deleted successfully."})
     }
    }catch(error){
        res.status(500).json({error: "Failed to delete hotel."})
    }
})

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})