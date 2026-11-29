
const express = require('express');
const rateLimit = require('express-rate-limit');
const sendEnquiryEmail = require('../utils/sendEmail');

const router = express.Router();

// Available services
const SERVICES = [
  'House Shifting',
  'Office Shifting',
  'Local Shifting',
  'Car & Bike Transport',
  'Packing & Unpacking',
  'A-Z Removings & Fittings',
];

// Maximum 10 enquiries per IP every 15 minutes
const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many requests. Please try again later.',
  },
});

// Validate phone number
const isValidPhone = (value) => {
  if (!/^[+\d][\d\s\-()]*$/.test(value)) return false;

  const digits = value.replace(/\D/g, '');

  return digits.length >= 7 && digits.length <= 15;
};

/**
 * @route   POST /api/enquiries
 * @desc    Validate enquiry and send email to business owner
 * @access  Public
 */
router.post('/', enquiryLimiter, async (req, res) => {
  try {
    // Convert input values into trimmed strings
    const str = (value) =>
      typeof value === 'string' ? value.trim() : '';

    const fullName = str(req.body.fullName);
    const phone = str(req.body.phone);
    const service = str(req.body.service);
    const message = str(req.body.message);

    // Validation
    const errors = {};

    if (!fullName) {
      errors.fullName = 'Full name is required';
    } else if (fullName.length > 100) {
      errors.fullName = 'Full name is too long';
    }

    if (!phone) {
      errors.phone = 'Phone number is required';
    } else if (!isValidPhone(phone)) {
      errors.phone = 'Enter a valid phone number';
    }

    if (!service) {
      errors.service = 'Please select a service';
    } else if (!SERVICES.includes(service)) {
      errors.service = 'Unsupported service selected';
    }

    if (message.length > 1000) {
      errors.message = 'Message cannot exceed 1000 characters';
    }

    // Return validation errors
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        message: Object.values(errors)[0],
        errors,
      });
    }

    // Send enquiry directly to business Gmail
    await sendEnquiryEmail({
      fullName,
      phone,
      service,
      message,
    });

    // Success only after email sending succeeds
    return res.status(201).json({
      success: true,
      emailSent: true,
      message: 'Enquiry submitted successfully',
    });

  } catch (error) {
    console.error('Enquiry submission error:', error);

    return res.status(500).json({
      success: false,
      emailSent: false,
      message: 'Unable to send enquiry. Please try again later.',
    });
  }
});

module.exports = router;
