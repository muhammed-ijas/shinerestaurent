import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white pt-24 pb-12 px-6 lg:px-12">
      <div className="container mx-auto max-w-6xl">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex mt-10 items-center gap-3 justify-center mb-4">
            <div className="h-px w-12 bg-orange-700"></div>
            <p className="text-sm uppercase tracking-widest text-orange-700 font-semibold">
              Get In Touch
            </p>
            <div className="h-px w-12 bg-orange-700"></div>
          </div>
          <h2 className="text-5xl lg:text-6xl font-serif text-orange-700 mb-4">
            Contact Us
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Have a question or want to make a reservation? We'd love to hear from you
          </p>
        </motion.div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          
          {/* Contact Information Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <h3 className="text-3xl font-serif text-orange-700 mb-8">Visit Us</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <MapPin className="text-orange-700" size={24} />
                </div>
                <div>
                  <p className="text-stone-800 font-semibold mb-1">Address</p>
                  <p className="text-stone-600">SH34, Poonoor, Kerala</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <Phone className="text-orange-700" size={24} />
                </div>
                <div>
                  <p className="text-stone-800 font-semibold mb-1">Phone</p>
                  <a href="tel:+919876543210" className="text-stone-600 hover:text-orange-700 transition-colors">
                    +91 98765 43210
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <Clock className="text-orange-700" size={24} />
                </div>
                <div>
                  <p className="text-stone-800 font-semibold mb-1">Hours</p>
                  <p className="text-stone-600">Mon-Sun: 10:00 AM - 10:00 PM</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8 flex flex-col gap-3">
              <a
                href="tel:+919876543210"
                className="bg-orange-700 text-white text-center py-3 rounded-lg hover:bg-orange-800 transition-all font-medium"
              >
                Call Now
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-orange-700 text-orange-700 text-center py-3 rounded-lg hover:bg-orange-700 hover:text-white transition-all font-medium"
              >
                WhatsApp Us
              </a>
            </div>
          </motion.div>

          {/* Message Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <h3 className="text-3xl font-serif text-orange-700 mb-8">Send Message</h3>
            <div className="space-y-4">
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full bg-orange-50 border border-orange-200 rounded-lg px-4 py-3 text-stone-800 placeholder-stone-500 focus:outline-none focus:border-orange-700 transition-all"
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  className="w-full bg-orange-50 border border-orange-200 rounded-lg px-4 py-3 text-stone-800 placeholder-stone-500 focus:outline-none focus:border-orange-700 transition-all"
                />
              </div>
              <div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Your Phone"
                  className="w-full bg-orange-50 border border-orange-200 rounded-lg px-4 py-3 text-stone-800 placeholder-stone-500 focus:outline-none focus:border-orange-700 transition-all"
                />
              </div>
              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  rows="5"
                  className="w-full bg-orange-50 border border-orange-200 rounded-lg px-4 py-3 text-stone-800 placeholder-stone-500 focus:outline-none focus:border-orange-700 transition-all resize-none"
                ></textarea>
              </div>
              <button
                onClick={handleSubmit}
                className="w-full bg-orange-700 text-white py-3 rounded-lg font-semibold hover:bg-orange-800 transition-all shadow-lg hover:shadow-xl"
              >
                Send Message
              </button>
            </div>
          </motion.div>
        </div>

        {/* Map or Additional Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="bg-orange-700 text-white rounded-3xl p-12 text-center"
        >
          <h3 className="text-3xl lg:text-4xl font-serif mb-4">
            Located in the Heart of Poonoor
          </h3>
          <p className="text-orange-100 mb-6 max-w-2xl mx-auto">
            Serving authentic Kerala cuisine since 1969. Easy to find on SH34, with ample parking available.
          </p>
          <p className="text-orange-100 text-sm">
            Looking forward to serving you!
          </p>
        </motion.div>

      </div>
    </div>
  );
};

export default Contact;