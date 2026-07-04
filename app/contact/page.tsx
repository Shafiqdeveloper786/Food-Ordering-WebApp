"use client";

import React, { useState } from "react";
import Link from "next/link";

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-9rem)]">
      {/* HERO SECTION */}
      <div className="bg-gradient-to-br from-red-500 to-red-700 text-white py-16 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold uppercase mb-3">Contact Us</h1>
        <p className="text-red-100 max-w-xl mx-auto text-sm md:text-base">
          Have a question, feedback, or a special request? We&apos;d love to hear from you!
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* LEFT — CONTACT INFO */}
        <div className="flex flex-col gap-8">
          <div>
            <h2 className="text-2xl font-bold text-red-500 uppercase mb-6 border-b-2 border-red-100 pb-3">
              Get In Touch
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Visit us, call us, or drop us a message. Our team is ready to help you with
              orders, feedback, catering requests, and more.
            </p>
          </div>

          {/* INFO CARDS */}
          <div className="flex flex-col gap-4">
            {/* Address */}
            <div className="flex items-start gap-4 p-4 rounded-xl bg-fuchsia-50 border border-red-100 hover:border-red-300 transition-colors duration-200">
              <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xl">📍</span>
              </div>
              <div>
                <h3 className="font-bold text-red-500 uppercase text-sm mb-1">Our Location</h3>
                <p className="text-gray-600 text-sm">123 Massimo Street, Little Italy</p>
                <p className="text-gray-600 text-sm">New York, NY 10013</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4 p-4 rounded-xl bg-fuchsia-50 border border-red-100 hover:border-red-300 transition-colors duration-200">
              <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xl">📞</span>
              </div>
              <div>
                <h3 className="font-bold text-red-500 uppercase text-sm mb-1">Phone</h3>
                <p className="text-gray-600 text-sm">+1 (123) 456-7890</p>
                <p className="text-gray-600 text-sm">+1 (123) 456-7891</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4 p-4 rounded-xl bg-fuchsia-50 border border-red-100 hover:border-red-300 transition-colors duration-200">
              <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xl">✉️</span>
              </div>
              <div>
                <h3 className="font-bold text-red-500 uppercase text-sm mb-1">Email</h3>
                <p className="text-gray-600 text-sm">hello@massimo.com</p>
                <p className="text-gray-600 text-sm">orders@massimo.com</p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-4 p-4 rounded-xl bg-fuchsia-50 border border-red-100 hover:border-red-300 transition-colors duration-200">
              <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xl">🕐</span>
              </div>
              <div>
                <h3 className="font-bold text-red-500 uppercase text-sm mb-1">Working Hours</h3>
                <p className="text-gray-600 text-sm">Mon – Fri: 10:00 AM – 11:00 PM</p>
                <p className="text-gray-600 text-sm">Sat – Sun: 11:00 AM – 12:00 AM</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — CONTACT FORM */}
        <div>
          <h2 className="text-2xl font-bold text-red-500 uppercase mb-6 border-b-2 border-red-100 pb-3">
            Send a Message
          </h2>

          {submitted ? (
            <div className="flex flex-col items-center justify-center gap-6 py-16 text-center bg-fuchsia-50 rounded-2xl border-2 border-red-100">
              <span className="text-7xl">🎉</span>
              <h3 className="text-2xl font-bold text-red-500">Message Sent!</h3>
              <p className="text-gray-500 max-w-xs">
                Thank you for reaching out. We&apos;ll get back to you within 24 hours.
              </p>
              <button
                onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                className="bg-red-500 text-white py-2 px-6 rounded-md hover:bg-red-600 transition-colors font-semibold uppercase text-sm"
              >
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Name */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-red-400 uppercase tracking-wider">
                  Your Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="p-3 ring-1 ring-gray-200 rounded-xl outline-none focus:ring-red-400 transition-all text-gray-700 placeholder-gray-300 bg-white"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-red-400 uppercase tracking-wider">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="p-3 ring-1 ring-gray-200 rounded-xl outline-none focus:ring-red-400 transition-all text-gray-700 placeholder-gray-300 bg-white"
                />
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-red-400 uppercase tracking-wider">
                  Subject
                </label>
                <select
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="p-3 ring-1 ring-gray-200 rounded-xl outline-none focus:ring-red-400 transition-all text-gray-700 bg-white"
                >
                  <option value="">Select a topic...</option>
                  <option value="order">Order Inquiry</option>
                  <option value="feedback">Feedback</option>
                  <option value="catering">Catering Request</option>
                  <option value="complaint">Complaint</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-red-400 uppercase tracking-wider">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Write your message here..."
                  className="p-3 ring-1 ring-gray-200 rounded-xl outline-none focus:ring-red-400 transition-all text-gray-700 placeholder-gray-300 bg-white resize-none"
                />
              </div>

              <button
                type="submit"
                className="bg-red-500 text-white py-4 rounded-xl font-bold uppercase tracking-wider hover:bg-red-600 transition-colors duration-200 mt-2"
              >
                Send Message →
              </button>
            </form>
          )}
        </div>
      </div>

      {/* MAP PLACEHOLDER */}
      <div className="w-full h-64 bg-gradient-to-br from-red-100 to-fuchsia-100 flex items-center justify-center border-t-2 border-red-100">
        <div className="text-center text-red-400">
          <p className="text-4xl mb-2">🗺️</p>
          <p className="font-bold uppercase text-sm tracking-widest">
            123 Massimo Street, New York
          </p>
          <p className="text-xs text-gray-400 mt-1">Google Maps Integration Coming Soon</p>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
