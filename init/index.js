const mongoose = require("mongoose");
const data = require("./data");
const Listing = require("../models/listing");
// db connection
main().then(() => {console.log("connected DB")}).catch(err => console.log(err));
async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/revise_major');
}
const initDB = async () => {
  await Listing.deleteMany({});
let alldata = data.data.map((obj) => ({...obj, owner: '68a369bd8451955a36dc3400'}));
  await Listing.insertMany(alldata);
  console.log("DB seeded data saved");
};
initDB();