import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ContactUs = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const [message, setMessage] = useState(null);

  const onSubmit = async (data) => {
    setMessage(null);
    try {
      const response = await fetch("http://localhost:5000/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setMessage({
          type: "success",
          text: "✅ Message sent successfully! Thank you for contacting us.",
        });
        reset();
        setTimeout(() => setMessage(null), 5000);
      } else {
        setMessage({
          type: "error",
          text: "❌ Failed to send message. Please try again later.",
        });
        setTimeout(() => setMessage(null), 5000);
      }
    } catch (error) {
      console.error("Error:", error);
      setMessage({
        type: "error",
        text: "⚠ Something went wrong. Try again later.",
      });
      setTimeout(() => setMessage(null), 5000);
    }
  };

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 py-16 px-6 md:px-20">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-extrabold text-blue-700 drop-shadow-sm">
              Contact <span className="text-blue-500">Eurotech</span>
            </h2>
            <p className="text-gray-600 mt-4 text-lg">
              Reach out to any of our offices — we’re always happy to help!
            </p>
          </motion.div>

          {/* Offices */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {[
              {
                title: "Head Office",
                address: "Regd.Off: 2284, Jaydev Vihar Square, Bhubaneswar-13, India",
                phone: "+91 9861093655",
                icon: "🏢",
              },
              {
                title: "Factory",
                address: "C/6, Chandaka I.E, Gayatri Vihar, Chandrasekharpur, Bhubaneswar-24, India",
                phone: "0674-2366950",
                icon: "🏭",
              },
              {
                title: "Branch Office",
                address: "HR Block, HR-219, 60 Feet Road, Pul Prahladpur, New Delhi-110044, India",
                phone: "+91 9876543210",
                icon: "📍",
              },
            ].map((office, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="backdrop-blur-md bg-white/60 border border-blue-100 shadow-lg rounded-2xl p-6 hover:shadow-xl hover:border-blue-300 transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-blue-700 mb-2">
                  {office.icon} {office.title}
                </h3>
                <div className="flex items-start mt-2">
                  <MapPin className="text-blue-700 mr-3 mt-1" />
                  <p className="text-gray-700 leading-snug">{office.address}</p>
                </div>
                <div className="flex items-start mt-2">
                  <Phone className="text-blue-700 mr-3 mt-1" />
                  <span className="text-gray-700">{office.phone}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Form Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 gap-12 items-start"
          >
            {/* Left Image / Info */}
            <div className="flex flex-col justify-center space-y-6">
              <h3 className="text-3xl font-bold text-gray-800">
                Send Us a Message 💬
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Whether you’re looking for support, partnership opportunities, or product inquiries — our team is ready to assist you. Just drop your details and we’ll get back shortly.
              </p>
              <div className="flex items-center gap-3 text-blue-700 font-semibold">
                <Mail />
                <span>eurotech_rkj@yahoo.com</span>
              </div>
            </div>

            {/* Right Form */}
            <div className="backdrop-blur-xl bg-gradient-to-br from-blue-600/80 to-blue-800/90 text-white shadow-xl rounded-3xl p-10 border border-blue-200">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Name */}
                <div>
                  <label className="block mb-1 font-medium">Full Name</label>
                  <input
                    {...register("name", { required: "Name is required" })}
                    className="w-full border border-blue-300 rounded-xl px-4 py-2 bg-white/20 placeholder-gray-100 focus:ring-2 focus:ring-blue-300 outline-none"
                    placeholder="Enter your name"
                  />
                  {errors.name && (
                    <p className="text-red-300 text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block mb-1 font-medium">Email Address</label>
                  <input
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^\S+@\S+$/i,
                        message: "Invalid email address",
                      },
                    })}
                    className="w-full border border-blue-300 rounded-xl px-4 py-2 bg-white/20 placeholder-gray-100 focus:ring-2 focus:ring-blue-300 outline-none"
                    placeholder="Enter your email"
                  />
                  {errors.email && (
                    <p className="text-red-300 text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>

                {/* Subject */}
                <div>
                  <label className="block mb-1 font-medium">Subject</label>
                  <input
                    {...register("subject", { required: "Subject is required" })}
                    className="w-full border border-blue-300 rounded-xl px-4 py-2 bg-white/20 placeholder-gray-100 focus:ring-2 focus:ring-blue-300 outline-none"
                    placeholder="Your subject"
                  />
                  {errors.subject && (
                    <p className="text-red-300 text-sm mt-1">{errors.subject.message}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="block mb-1 font-medium">Message</label>
                  <textarea
                    {...register("message", { required: "Message cannot be empty" })}
                    rows="4"
                    className="w-full border border-blue-300 rounded-xl px-4 py-2 bg-white/20 placeholder-gray-100 focus:ring-2 focus:ring-blue-300 outline-none"
                    placeholder="Write your message here..."
                  ></textarea>
                  {errors.message && (
                    <p className="text-red-300 text-sm mt-1">{errors.message.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={isSubmitting}
                  type="submit"
                  className="w-full bg-white text-blue-700 py-3 rounded-xl font-semibold hover:bg-blue-100 transition-all duration-300"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </motion.button>

                {message && (
                  <div
                    className={`mt-4 p-3 rounded-xl text-center font-medium ${
                      message.type === "success"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {message.text}
                  </div>
                )}
              </form>
            </div>
          </motion.div>

          {/* Google Map */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-20"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14642.058564653357!2d85.8135934!3d20.2960597!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19a7b0c3e0b73f%3A0x7e2f79cce524b75!2sBhubaneswar%2C%20Odisha!5e0!3m2!1sen!2sin!4v1698666666666!5m2!1sen!2sin"
              width="100%"
              height="400"
              className="rounded-3xl border-0 shadow-lg"
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default ContactUs;
