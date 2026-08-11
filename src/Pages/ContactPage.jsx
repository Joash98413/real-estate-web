import React from 'react';
import { FaPhone, FaWhatsapp, FaMapMarkerAlt, FaEnvelope } from 'react-icons/fa';

const ContactPage = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would handle form submission here (e.g., send to an API)
    alert('Thank you for your message! We will get back to you shortly.');
    e.target.reset();
  };

  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto max-w-4xl px-4">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">Contact Us</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-8 rounded-lg shadow-lg">
          {/* Contact Information */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">Get in Touch</h2>
              <p className="text-gray-600">We'd love to hear from you. Here's how you can reach us.</p>
            </div>
            <div className="space-y-4">
              <a href="tel:+254798560609" className="flex items-center gap-4 text-lg text-gray-700 hover:text-blue-700 transition">
                <FaPhone className="text-blue-500" />
                <span>+254 798 560 609</span>
              </a>
              <a href="https://wa.me/254798560609" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-lg text-gray-700 hover:text-blue-700 transition">
                <FaWhatsapp className="text-blue-500" />
                <span>WhatsApp</span>
              </a>
              <div className="flex items-start gap-4 text-lg text-gray-700">
                <FaMapMarkerAlt className="text-blue-500 mt-1 flex-shrink-0" />
                <span>Nairobi, Kenya</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
              <input type="text" id="name" name="name" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
              <input type="email" id="email" name="email" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
              <textarea id="message" name="message" rows="4" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"></textarea>
            </div>
            <button type="submit" className="w-full rounded-lg bg-blue-800 py-3 text-lg font-semibold text-white transition hover:bg-blue-900">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;