const express = require('express');
const Complaint = require('../models/Complaint');
const { protect, admin } = require('../middleware/auth');
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");
const router = express.Router();

// router.post('/', protect, async (req, res) => {
//   try {
//     const { title, description, department, priority } = req.body;

//     const complaint = await Complaint.create({
//       userId: req.user._id,
//       title,
//       description,
//       department,
//       priority,
//     });

//     const populatedComplaint = await Complaint.findById(complaint._id).populate('userId', 'name email');

//     res.status(201).json(populatedComplaint);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Server error' });
//   }
// });
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "complaints",
    allowed_formats: ["jpg", "png", "jpeg"],
  },
});
router.post('/', protect, async (req, res) => {
try {
  if (!req.user) {
    return res.status(401).json({ message: 'User not authenticated' });
  }

  // ✅ ADD location here
  const { title, description, department, priority, location } = req.body;

  const complaint = await Complaint.create({
    userId: req.user._id,
    title,
    description,
    department,
    priority,
    location, // ✅ ADD THIS
  });

  const populatedComplaint = await Complaint.findById(complaint._id)
    .populate('userId', 'name email');

  res.status(201).json(populatedComplaint);

} catch (error) {
  console.error("CREATE ERROR:", error);
  res.status(500).json({ message: error.message });
}
});

router.get('/', protect, async (req, res) => {
  try {
    let complaints;
    
    if (req.user.role === 'admin') {
      complaints = await Complaint.find().populate('userId', 'name email').sort({ createdAt: -1 });
    } else {
      complaints = await Complaint.find({ userId: req.user._id }).populate('userId', 'name email').sort({ createdAt: -1 });
    }

    res.json(complaints);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/public', async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .select('ticketId title department status createdAt')
      .populate('userId', 'name')
      .sort({ createdAt: -1 });

    res.json(complaints);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/track/:ticketId', async (req, res) => {
  try {
    const complaint = await Complaint.findOne({ ticketId: req.params.ticketId })
      .select('ticketId title department status priority createdAt updatedAt')
      .populate('userId', 'name');

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    res.json(complaint);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/:id', protect, admin, async (req, res) => {
  try {
    const { status } = req.body;

    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    complaint.status = status;
    await complaint.save();

    const updatedComplaint = await Complaint.findById(complaint._id).populate('userId', 'name email');

    res.json(updatedComplaint);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/my-complaints', protect, async (req, res) => {
  try {
    const complaints = await Complaint.find({ userId: req.user._id })
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });

    res.json(complaints);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;











// const express = require('express');
// const Complaint = require('../models/Complaint');
// const { protect, admin } = require('../middleware/auth');

// const multer = require("multer");
// const { CloudinaryStorage } = require("multer-storage-cloudinary");
// const cloudinary = require("../config/cloudinary");

// const router = express.Router();


// // ✅ CLOUDINARY STORAGE
// const storage = new CloudinaryStorage({
//   cloudinary: cloudinary,
//   params: {
//     folder: "complaints",
//     allowed_formats: ["jpg", "png", "jpeg"],
//   },
// });

// const upload = multer({ storage });


// // ================== CREATE ==================
// router.post('/', protect, async (req, res) => {
//   try {
//     if (!req.user) {
//       return res.status(401).json({ message: 'User not authenticated' });
//     }

//     const { title, description, department, priority, location } = req.body;

//     const complaint = await Complaint.create({
//       userId: req.user._id,
//       title,
//       description,
//       department,
//       priority,
//       location,
//     });

//     const populatedComplaint = await Complaint.findById(complaint._id)
//       .populate('userId', 'name email');

//     res.status(201).json(populatedComplaint);

//   } catch (error) {
//     console.error("CREATE ERROR:", error);
//     res.status(500).json({ message: error.message });
//   }
// });


// // ================== GET ALL ==================
// router.get('/', protect, async (req, res) => {
//   try {
//     let complaints;

//     if (req.user.role === 'admin') {
//       complaints = await Complaint.find()
//         .populate('userId', 'name email')
//         .sort({ createdAt: -1 });
//     } else {
//       complaints = await Complaint.find({ userId: req.user._id })
//         .populate('userId', 'name email')
//         .sort({ createdAt: -1 });
//     }

//     res.json(complaints);
//   } catch (error) {
//     res.status(500).json({ message: 'Server error' });
//   }
// });


// // ================== PUBLIC ==================
// router.get('/public', async (req, res) => {
//   try {
//     const complaints = await Complaint.find()
//       .select('ticketId title department status createdAt')
//       .populate('userId', 'name')
//       .sort({ createdAt: -1 });

//     res.json(complaints);
//   } catch (error) {
//     res.status(500).json({ message: 'Server error' });
//   }
// });


// // ================== TRACK ==================
// router.get('/track/:ticketId', async (req, res) => {
//   try {
//     const complaint = await Complaint.findOne({ ticketId: req.params.ticketId })
//       .populate('userId', 'name');

//     if (!complaint) {
//       return res.status(404).json({ message: 'Complaint not found' });
//     }

//     res.json(complaint);
//   } catch (error) {
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// router.put(
//   '/:id',
//   protect,
//   admin,
//   upload.fields([
//     { name: 'before', maxCount: 1 },
//     { name: 'after', maxCount: 1 },
//   ]),
//   async (req, res) => {
//     try {
//       const { status } = req.body;

//       const complaint = await Complaint.findById(req.params.id);
//       if (!complaint) {
//         return res.status(404).json({ message: 'Complaint not found' });
//       }

//       // ✅ SAFE FILE ACCESS
//       const beforeFile = req.files?.before?.[0];
//       const afterFile = req.files?.after?.[0];

//       // 🚨 VALIDATION ONLY WHEN NEEDED
//       if (
//         (status === "Resolved" || status === "Closed") &&
//         (!beforeFile || !afterFile)
//       ) {
//         return res.status(400).json({
//           message: "Upload BOTH before & after images",
//         });
//       }

//       // ✅ UPDATE STATUS
//       complaint.status = status;

//       // ✅ SAVE IMAGES IF PROVIDED
//       if (beforeFile) {
//         complaint.beforeImage = beforeFile.path;
//       }

//       if (afterFile) {
//         complaint.afterImage = afterFile.path;
//       }

//       complaint.updatedAt = new Date();

//       await complaint.save();

//       const updatedComplaint = await Complaint.findById(complaint._id)
//         .populate('userId', 'name email');

//       res.json(updatedComplaint);

//     } catch (error) {
//       console.error("🔥 UPDATE ERROR:", error);
//       res.status(500).json({ message: error.message });
//     }
//   }
// );
// // // ================== ✅ UPDATE (IMPORTANT PART) ==================
// // router.put(
// //   '/:id',
// //   protect,
// //   admin,
// //   upload.fields([
// //     { name: 'before', maxCount: 1 },
// //     { name: 'after', maxCount: 1 },
// //   ]),
// //   async (req, res) => {
// //     try {
// //       const { status } = req.body;

// //       const complaint = await Complaint.findById(req.params.id);
// //       if (!complaint) {
// //         return res.status(404).json({ message: 'Complaint not found' });
// //       }

// //       // 🚫 VALIDATION
// //       if (
// //         (status === "Resolved" || status === "Closed") &&
// //         (!req.files?.before || !req.files?.after)
// //       ) {
// //         return res.status(400).json({
// //           message: "Upload BEFORE and AFTER images",
// //         });
// //       }

// //       // ✅ UPDATE STATUS
// //       complaint.status = status;

// //       // ✅ SAVE CLOUDINARY URLs
// //       if (req.files?.before) {
// //         complaint.beforeImage = req.files.before[0].path;
// //       }

// //       if (req.files?.after) {
// //         complaint.afterImage = req.files.after[0].path;
// //       }

// //       complaint.updatedAt = new Date();

// //       await complaint.save();

// //       const updatedComplaint = await Complaint.findById(complaint._id)
// //         .populate('userId', 'name email');

// //       res.json(updatedComplaint);

// //     } catch (error) {
// //       console.error("UPDATE ERROR:", error);
// //       res.status(500).json({ message: error.message });
// //     }
// //   }
// // );


// // ================== MY COMPLAINTS ==================
// router.get('/my-complaints', protect, async (req, res) => {
//   try {
//     const complaints = await Complaint.find({ userId: req.user._id })
//       .populate('userId', 'name email')
//       .sort({ createdAt: -1 });

//     res.json(complaints);
//   } catch (error) {
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// module.exports = router;
