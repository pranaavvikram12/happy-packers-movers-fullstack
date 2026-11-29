import React, { useState, useEffect, useRef } from 'react';
import { submitEnquiry } from '../api/api';
import './EnquiryModal.css';

export const SERVICE_OPTIONS = [
  'House Shifting',
  'Office Shifting',
  'Local Shifting',
  'Car & Bike Transport',
  'Packing & Unpacking',
  'A-Z Removings & Fittings',
];

const INITIAL_FORM = { fullName: '', phone: '', service: '', message: '' };

const validate = ({ fullName, phone, service }) => {
  const errors = {};
  if (!fullName.trim()) errors.fullName = 'Full name is required';

  const digits = phone.replace(/\D/g, '');
  if (!phone.trim()) errors.phone = 'Phone number is required';
  else if (!/^[+\d][\d\s\-()]*$/.test(phone.trim()) || digits.length < 7 || digits.length > 15)
    errors.phone = 'Enter a valid phone number';

  if (!service) errors.service = 'Please select a service';
  return errors;
};

function EnquiryModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // null | 'success' | 'error'
  const [statusMessage, setStatusMessage] = useState('');
  const closeTimer = useRef(null);

  // Escape key + body scroll lock while open
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  // Reset alert state whenever the modal is reopened; clear timers on unmount
  useEffect(() => {
    if (isOpen) {
      setStatus(null);
      setStatusMessage('');
    }
    return () => clearTimeout(closeTimer.current);
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const errors = validate(formData);
    setFieldErrors(errors);
    if (Object.keys(errors).length) {
      setStatus('error');
      setStatusMessage('Please fix the highlighted fields.');
      return;
    }

    setLoading(true);
    setStatus(null);
    setStatusMessage('');

    try {
      await submitEnquiry({
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim(),
        service: formData.service,
        message: formData.message.trim(),
      });

      setStatus('success');
      setStatusMessage("Thank you! Your enquiry was submitted successfully. We'll contact you soon.");
      setFormData(INITIAL_FORM);
      setFieldErrors({});
      closeTimer.current = setTimeout(onClose, 3500);
    } catch (err) {
      setStatus('error');
      if (err.response) {
        // Server replied with 4xx / 5xx
        setStatusMessage(err.response.data?.message || 'Something went wrong. Please try again.');
        if (err.response.data?.errors) setFieldErrors(err.response.data.errors);
      } else {
        // No response: server down, offline, or timeout
        setStatusMessage('Could not reach the server. Please check your connection or call us directly.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="enquiry-overlay"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="enquiry-modal" role="dialog" aria-modal="true" aria-labelledby="enquiry-title">
        <button className="enquiry-close-btn" onClick={onClose} aria-label="Close">
          ✕
        </button>

        {/* Header: single clean title */}
        <div className="enquiry-header">
          <h2 id="enquiry-title">Quick Enquiry — Fill your details</h2>
        </div>

        <div className="enquiry-body">
          {status && (
            <div className={`enquiry-alert ${status}`} role="alert">
              {status === 'success' ? '✅ ' : '❌ '}
              {statusMessage}
            </div>
          )}

          <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
            <div className="enquiry-form-group">
              <label htmlFor="eq-fullName">
                Full Name <span className="required">*</span>
              </label>
              <input
                id="eq-fullName"
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                maxLength={100}
                autoComplete="name"
                aria-invalid={!!fieldErrors.fullName}
                disabled={loading}
              />
              {fieldErrors.fullName && <span className="enquiry-field-error">{fieldErrors.fullName}</span>}
            </div>

            <div className="enquiry-form-group">
              <label htmlFor="eq-phone">
                Phone <span className="required">*</span>
              </label>
              <input
                id="eq-phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                maxLength={20}
                autoComplete="tel"
                aria-invalid={!!fieldErrors.phone}
                disabled={loading}
              />
              {fieldErrors.phone && <span className="enquiry-field-error">{fieldErrors.phone}</span>}
            </div>

            <div className="enquiry-form-group">
              <label htmlFor="eq-service">
                Service <span className="required">*</span>
              </label>
              <select
                id="eq-service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                aria-invalid={!!fieldErrors.service}
                disabled={loading}
              >
                <option value="">Select a service</option>
                {SERVICE_OPTIONS.map((svc) => (
                  <option key={svc} value={svc}>
                    {svc}
                  </option>
                ))}
              </select>
              {fieldErrors.service && <span className="enquiry-field-error">{fieldErrors.service}</span>}
            </div>

            <div className="enquiry-form-group">
              <label htmlFor="eq-message">Message</label>
              <textarea
                id="eq-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your move... (optional)"
                rows={3}
                maxLength={1000}
                disabled={loading}
              />
            </div>

            <button type="submit" className="enquiry-submit-btn" disabled={loading}>
              {loading ? (
                <>
                  <span className="enquiry-spinner" />
                  Submitting…
                </>
              ) : (
                'Submit Enquiry →'
              )}
            </button>
          </form>
        </div>

        <div className="enquiry-footer">
          <p>🔒 Your information is secure and will never be shared.</p>
        </div>
      </div>
    </div>
  );
}

export default EnquiryModal;
