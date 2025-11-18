import React, { useState } from "react";

export default function EnquiryForm({ onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    description: "",
  });

  const [status, setStatus] = useState({ message: "", type: "" }); 
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ message: "", type: "" });

    try {
      const response = await fetch("http://localhost:5000/send-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setStatus({ message: "✅ Enquiry sent successfully!", type: "success" });
        setFormData({ name: "", email: "", phone: "", description: "" });

        // Close form after short delay
        setTimeout(() => {
          onClose();
        }, 1500);
      } else {
        setStatus({ message: "❌ Failed to send enquiry. Please try again.", type: "error" });
      }
    } catch (error) {
      console.error("Error:", error);
      setStatus({ message: "⚠️ Something went wrong. Try again later.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
    <div
  className="
    bg-white rounded-lg p-5 sm:p-8
    w-[80%] sm:w-[85%] md:w-[70%] lg:w-[60%] xl:max-w-md
    relative shadow-xl
    max-h-[90vh] overflow-y-auto
  "
>
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-gray-600 hover:text-gray-900 font-bold text-2xl"
          aria-label="Close form"
        >
          &times;
        </button>

        {/* Header */}
        <div className="mb-6 text-center">
          <img src="/euro.jpg" alt="EuroTech" className="mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-800">Enquiry Form</h2>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="border-b border-gray-400 focus:outline-none w-full py-2 placeholder-gray-500"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="border-b border-gray-400 focus:outline-none w-full py-2 placeholder-gray-500"
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="border-b border-gray-400 focus:outline-none w-full py-2 placeholder-gray-500"
            required
          />
          <textarea
            name="description"
            placeholder="Description..."
            value={formData.description}
            onChange={handleChange}
            className="border-b border-gray-400 focus:outline-none w-full py-2 resize-none placeholder-gray-500"
            rows="3"
            required
          />

          {/* reCAPTCHA placeholder */}
          <div className="my-4">
            <label className="inline-flex items-center">
              <input type="checkbox" required className="form-checkbox accent-blue-500" />
              <span className="ml-2 text-sm text-gray-600">I'm not a robot</span>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold text-white transition-all ${
              loading ? "bg-blue-300" : "bg-blue-500 hover:bg-blue-600"
            }`}
          >
            {loading ? "Sending..." : "Submit →"}
          </button>

          {/* ✅ Status Message Below Button */}
          {status.message && (
            <p
              className={`text-center mt-3 text-sm font-medium ${
                status.type === "success" ? "text-green-600" : "text-red-500"
              }`}
            >
              {status.message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}