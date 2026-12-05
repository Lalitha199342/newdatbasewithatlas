import mongoose from 'mongoose';
import Case from '../models/caseModel.js';




const addCase = async (req, res) => {
  try {
    const caseobj = new Case({
      title: req.body.title,
      description: req.body.description,
      customer_id: req.body.customer_id,
      assigned_to: req.body.assigned_to,
      priority: req.body.priority,
      status: req.body.status
    });
    await caseobj.save();
    res.status(201).json({ success: true, message: "Case added successfully" });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

const UpdateCase = async (req, res) => {
    const foundedcase = await Case.findByIdAndUpdate(req.params.id, { priority: req.body.priority, status: req.body.status,title: req.body.title})
    console.log(foundedcase)
    if (foundedcase) {
        //updation logic
        res.json({ success: true, message: "case got updated" })
    }
    else {
        res.json({ success: false, message: "no case is there with this particular ID...so cant update it..." })
    }
  }
  const UpdateCasebyId = async (req, res) => {

    const foundedCase= await Case.findByIdAndUpdate(req.params.id, { title: req.body.title, description: req.body.description })
    console.log(foundedCase)
    if (foundedCase) {
        //updation logic
        res.json({ success: true, message: "case got updated" })
    }
    else {
        res.json({ success: false, message: "no case is there with this particular ID...so cant update it..." })
    }
  }
export { addCase, UpdateCase, UpdateCasebyId }