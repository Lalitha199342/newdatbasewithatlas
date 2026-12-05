import Customer from "../models/customerModel.js";



  const Getallcustomers = async (req, res) => {
    let details = await Customer.find();
    console.log(details);
    // res.send("customer Details fetched successfully!")
    if (details) {
        res.json({ success: true, message: "Customer details fetched successfully!", data: details })
    }
    else {
        res.json({ success: false, message: "failed in fetching the details!", })
    }
  }
  const DisplayparticularCustomer = async (req,res)=>{
    const foundedcustomer = await Customer.findById(req.params.id)
    if(foundedcustomer){
        res.json({success:true,message:"data fetched successfully",foundedcustomer})
    }
    else{
        res.json({success:false,message:"no customer exists with this id"})
    }
  }
  const DeleteRegisteredCustomer =async (req,res)=>{
    const foundedcustomer = await Customer.findByIdAndDelete(req.params.id);
    if(foundedcustomer){
        res.json({success:true,message:'deleted customer successfully'})
    }
    else{
        res.json({success:false,message:"no customer exists with this id- unable to delete"})
    }
  }
  const addRegisteredCustomer = async (req, res) => {
    const customerobj = new Customer({
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
        address: req.body.address
    })
    await customerobj.save();
    res.send("Data inserted successfully!")
  }
         
  const updateRegisteredCustomer = async (req, res) => {
    const foundedcustomer = await Customer.findByIdAndUpdate(req.params.id, { name: req.body.name, email: req.body.email })
    console.log(foundedcustomer)
    if (foundedcustomer) {
        //updation logic
        res.json({ success: true, message: "customer got updated" })
    }
    else {
        res.json({ success: false, message: "no customer is there with this particular ID...so cant update it..." })
    }

  }
  export { Getallcustomers, updateRegisteredCustomer, DeleteRegisteredCustomer, DisplayparticularCustomer, addRegisteredCustomer }  