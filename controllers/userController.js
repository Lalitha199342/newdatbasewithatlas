import User from '../models/userModel.js';



  const getallusers = async (req, res) => {
    let details = await User.find();
    console.log(details);
    // res.send("customer Details fetched successfully!")
    if (details) {
        res.json({ success: true, message: "User details fetched successfully!", data: details })
    }
    else {
        res.json({ success: false, message: "failed in fetching the details!", })
    }
  }
  export { getallusers }