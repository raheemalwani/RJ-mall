import { Mail, Phone, MapPin, Send, Facebook, Instagram, Twitter } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
          {/* Info Side */}
          <div className="lg:w-1/3 bg-royal-blue p-12 text-white">
            <h2 className="text-3xl font-display font-bold mb-8">Get in Touch</h2>
            <p className="text-white/70 mb-12">
              Have questions about our products or services? We're here to help you 24/7.
            </p>

            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white/10 rounded-xl">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold">Call Us</h4>
                  <p className="text-white/70">+1 (234) 567-890</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white/10 rounded-xl">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold">Email Us</h4>
                  <p className="text-white/70">support@rjmall.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white/10 rounded-xl">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold">Visit Us</h4>
                  <p className="text-white/70">123 Mall Street, RJ City, RJ 56789</p>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-8 border-t border-white/10 flex space-x-6">
              <a href="#" className="hover:text-white/100 transition-colors"><Facebook className="w-6 h-6" /></a>
              <a href="#" className="hover:text-white/100 transition-colors"><Instagram className="w-6 h-6" /></a>
              <a href="#" className="hover:text-white/100 transition-colors"><Twitter className="w-6 h-6" /></a>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-2/3 p-12">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Your Name"
                    className="w-full bg-gray-50 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-royal-blue outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="example@mail.com"
                    className="w-full bg-gray-50 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-royal-blue outline-none transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Message</label>
                <textarea 
                  rows={6}
                  placeholder="How can we help you?"
                  className="w-full bg-gray-50 border-none rounded-xl px-5 py-4 focus:ring-2 focus:ring-royal-blue outline-none transition-all resize-none"
                />
              </div>
              <button 
                className="bg-royal-blue text-white px-10 py-5 rounded-xl font-bold flex items-center justify-center hover:bg-royal-blue-light transition-all shadow-lg active:scale-95 translate-y-0 hover:-translate-y-1"
              >
                Send Message
                <Send className="ml-3 w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-12 rounded-3xl overflow-hidden h-96 bg-gray-200 grayscale shadow-inner relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/80 backdrop-blur-md px-6 py-3 rounded-full flex items-center shadow-lg">
              <MapPin className="w-5 h-5 text-royal-blue mr-3" />
              <span className="font-bold text-gray-800">Find us at RJ Mall, Main Plaza.</span>
            </div>
          </div>
          <img 
            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1200&auto=format&fit=crop" 
            alt="Map" 
            className="w-full h-full object-cover opacity-50"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </section>
  );
}
