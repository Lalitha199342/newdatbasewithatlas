import mongoose from 'mongoose';

const caseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Case title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Case description is required']
  },
  customer_id: {
    type: String,
    required: [true, 'Customer ID is required']
  },
  assigned_to: {
    type: String,
    
    default: null
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['open', 'in-progress', 'closed'],
    default: 'open'
  }
}, { timestamps: true });

const Case = mongoose.model('Case', caseSchema);
export default Case;
