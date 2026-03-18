



// const mongoose = require('mongoose');

// const generateTicketId = () => {
//   const timestamp = Date.now().toString(36);
//   const random = Math.random().toString(36).substr(2, 5);
//   return `TKT-${timestamp}-${random}`.toUpperCase();
// };

// const ComplaintSchema = new mongoose.Schema({
//   ticketId: {
//     type: String,
//     required: true,
//     unique: true,
//     default: generateTicketId,
//   },
//   userId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'User',
//     required: true,
//   },
//   title: {
//     type: String,
//     required: [true, 'Please provide a title'],
//     trim: true,
//     maxlength: [100, 'Title cannot be more than 100 characters'],
//   },
//   description: {
//     type: String,
//     required: [true, 'Please provide a description'],
//     trim: true,
//     maxlength: [1000, 'Description cannot be more than 1000 characters'],
//   },

//   // ✅ NEW FIELD
//   location: {
//     type: String,
//     required: [true, 'Please provide a location'],
//     trim: true,
//   },

//   department: {
//     type: String,
//     required: [true, 'Please provide a department'],
//     enum: ['Road', 'Water', 'Electricity', 'Sanitation'],
//   },

//   priority: { 
//     type: String,
//     required: [true, 'Please provide a priority'],
//     enum: ['Low', 'Medium', 'High', 'Urgent'],
//     default: 'Medium',
//   },

//   status: {
//     type: String,
//     enum: ['Submitted', 'In Progress', 'Resolved', 'Closed'],
//     default: 'Submitted',
//   },

//   createdAt: {
//     type: Date,
//     default: Date.now,
//   },

//   updatedAt: {
//     type: Date,
//     default: Date.now,
//   },
// });

// ComplaintSchema.pre('save', function (next) {
//   this.updatedAt = Date.now();
//   next();
// });

// module.exports = mongoose.model('Complaint', ComplaintSchema);













const mongoose = require('mongoose');


const generateTicketId = () => {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substr(2, 5);
  return `TKT-${timestamp}-${random}`.toUpperCase();
};

const ComplaintSchema = new mongoose.Schema({
  ticketId: {
    type: String,
    required: true,
    unique: true,
    default: generateTicketId,
  },

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },

  title: {
    type: String,
    required: [true, 'Please provide a title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters'],
  },

  description: {
    type: String,
    required: [true, 'Please provide a description'],
    trim: true,
    maxlength: [1000, 'Description cannot be more than 1000 characters'],
  },

  location: {
    type: String,
    required: [true, 'Please provide a location'],
    trim: true,
  },

  department: {
    type: String,
    required: [true, 'Please provide a department'],
    enum: ['Road', 'Water', 'Electricity', 'Sanitation'],
  },

  priority: { 
    type: String,
    required: [true, 'Please provide a priority'],
    enum: ['Low', 'Medium', 'High', 'Urgent'],
    default: 'Medium',
  },

  status: {
    type: String,
    enum: ['Submitted', 'In Progress', 'Resolved', 'Closed'],
    default: 'Submitted',
  },

  // ✅ NEW CLOUDINARY FIELDS
  beforeImage: {
    type: String, // Cloudinary URL
  },

  afterImage: {
    type: String, // Cloudinary URL
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },

  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

ComplaintSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Complaint', ComplaintSchema);