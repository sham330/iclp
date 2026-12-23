"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaTimes, FaCheckCircle, FaArrowRight, FaUsers, FaUserTie, FaClock, FaCalendarAlt, FaBriefcase, FaLaptop, FaRupeeSign, FaShieldAlt, FaCommentDots } from "react-icons/fa";
import SEO from "../SEO/SEO";

const ModalBooking = ({ onClose }) => {
  const courses = [
    { name: "Java", type: "regular" },
    { name: "Python", type: "regular" },
    { name: "R Programming", type: "regular" },
    { name: "JavaScript", type: "regular" },
    { name: "PHP", type: "regular" },
    { name: "Full Stack Developer", type: "regular" },
    { name: "Node.js", type: "regular" },
    { name: "ReactJS", type: "regular" },
    { name: "Microsoft Azure", type: "regular" },
    { name: "AWS", type: "regular" },
    { name: "DevOps", type: "regular" },
    { name: "Cyber Security", type: "regular" },
    { name: "Ethical Hacking", type: "regular" },
    { name: "Selenium", type: "regular" },
    { name: "Manual Testing Course", type: "regular" },
    { name: "JMeter Course", type: "regular" },
    { name: "ETL Testing", type: "regular" },
    { name: "LoadRunner", type: "regular" },
    { name: "SoapUI", type: "regular" },
    { name: "Data Science Course", type: "regular" },
    { name: "Artificial Intelligence", type: "regular" },
    { name: "Digital Marketing", type: "regular" },
    { name: "Excel", type: "regular" },
    { name: "HTML", type: "regular" },
    { name: "UI and UX", type: "regular" },
    { name: "Salesforce", type: "regular" },
    { name: "C Sharp", type: "regular" },
    { name: "UNIX SHELL Scripting", type: "regular" },
    { name: "Workday HCM", type: "regular" },
    { name: "Salesforce Online Training", type: "regular" },
    { name: "Salesforce Developer", type: "regular" },
    { name: "Azure DevOps", type: "regular" },
    { name: "Angular", type: "regular" },
    { name: "WordPress", type: "regular" },
    { name: "CSS Online", type: "regular" },
    { name: "Machine Learning", type: "regular" },
    { name: "Data Science With Python", type: "regular" },
    { name: "Machine Learning with Python", type: "regular" },
    { name: "Machine Learning using R", type: "regular" },
    { name: "MySQL", type: "regular" },
    { name: "SQL with PHP", type: "regular" },
    { name: "Microsoft Dynamics 365", type: "regular" },
    { name: "Microsoft Excel", type: "regular" },
    { name: "Excel Macros and VBA", type: "regular" },
    { name: "jQuery", type: "regular" },
    { name: "SAP FICO", type: "sap" },
    { name: "SAP MM", type: "sap" },
    { name: "SAP SD", type: "sap" },
    { name: "SAP PP", type: "sap" },
    { name: "SAP ABAP", type: "sap" },
    { name: "Oracle Financials", type: "oracle" },
    { name: "Oracle SCM", type: "oracle" },
    { name: "Oracle HCM", type: "oracle" },
  ];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    qualification: "",
    experience: "",
    notes: "",
  });
  const [extraCourse, setExtraCourse] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("currentCourseName") || "";
    if (saved) {
      const exists = courses.some((c) => c.name === saved);
      if (!exists) setExtraCourse(saved);
      setFormData((prev) => ({ ...prev, course: saved }));
    }
  }, []);

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validate = () => {
    const errs = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errs.email = "Invalid email address";
    if (!/^[0-9]{10}$/.test(formData.phone)) errs.phone = "Invalid phone number";
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone' && !/^\d*$/.test(value)) return;
    setFormData((prev) => ({ ...prev, [name]: name === 'phone' ? value.slice(0, 10) : value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSubmitSuccess(true);
        setTimeout(() => {
          setFormData({ name: "", email: "", phone: "", course: "", qualification: "", experience: "", notes: "" });
          setErrors({});
          setIsSubmitting(false);
          setSubmitSuccess(false);
          onClose();
          window.location.href = "/thank-you/";
        }, 500);
      } else {
        const data = await res.json();
        alert(`❌ ${data.message || "Failed to send booking details."}`);
        setIsSubmitting(false);
      }
    } catch (err) {
      console.error(err);
      alert("Network error. Try again.");
      setIsSubmitting(false);
    }
  };

  const inputCls = (field) =>
    `w-full p-[9px] rounded-[8px] border text-sm bg-white ${errors[field] ? "border-red-500" : "border-[#ddd]"}`;

  return (
    <motion.div
      className="fixed inset-0 bg-black/50 z-[1000] flex justify-center items-center p-4 overflow-y-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <SEO
        title="Book Fast Enquiry for Limited Time Offers – Enroll Now!"
        description="Hurry! Book your enquiry now and grab limited-time offers on top online courses. Secure your spot in high-demand programs with special discounts and exclusive deals!"
        image="https://drive.google.com/drive/u/0/folders/1SxfUxy5nkpMbPMkit0Szg2eL7TmknHIv"
        url="https://iclptech.in/"
      />

      <motion.div
        className="bg-white rounded-[16px] w-full max-w-[760px] shadow-[0_20px_50px_rgba(0,0,0,0.2)] relative flex flex-col md:flex-row overflow-hidden my-auto"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          className="absolute top-[12px] right-[12px] bg-transparent border-none cursor-pointer z-10 text-gray-500 hover:text-black"
          onClick={onClose}
        >
          <FaTimes size={18} />
        </button>

        {/* LEFT - FORM */}
        <div className="w-full md:w-1/2 p-[20px] flex flex-col gap-[10px] pt-10">
          {submitSuccess ? (
            <div className="flex flex-col items-center justify-center flex-1 gap-4 py-16">
              <FaCheckCircle size={40} color="#22c55e" />
              <h2 className="text-2xl font-bold">Enquiry Submitted!</h2>
              <p className="text-gray-600">We'll contact you shortly.</p>
            </div>
          ) : (
            <>
              <h2 className="text-lg font-bold leading-snug">Start Your IT Career with Expert Guidance</h2>
              <p className="text-gray-500 text-xs -mt-2">Get personalized course recommendations from industry experts</p>

              <form onSubmit={sendEmail} className="space-y-[8px]">
                <input
                  type="text" name="name" placeholder="Full Name"
                  value={formData.name} onChange={handleChange} required
                  className={inputCls("name")}
                />

                <div>
                  <input
                    type="tel" name="phone" placeholder="Mobile Number"
                    value={formData.phone} onChange={handleChange} required
                    maxLength={10} inputMode="numeric" pattern="\d{10}"
                    className={inputCls("phone")}
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <input
                    type="email" name="email" placeholder="Email Address"
                    value={formData.email} onChange={handleChange} required
                    className={inputCls("email")}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>

                <select name="course" value={formData.course} onChange={handleChange} required className={inputCls("course")}>
                  <option value="">Select Your Course</option>
                  {extraCourse && <option value={extraCourse}>{extraCourse}</option>}
                  <optgroup label="Regular Courses">
                    {courses.filter((c) => c.type === "regular").map((c, i) => <option key={i} value={c.name}>{c.name}</option>)}
                  </optgroup>
                  <optgroup label="SAP Courses">
                    {courses.filter((c) => c.type === "sap").map((c, i) => <option key={i} value={c.name}>{c.name}</option>)}
                  </optgroup>
                  <optgroup label="Oracle Courses">
                    {courses.filter((c) => c.type === "oracle").map((c, i) => <option key={i} value={c.name}>{c.name}</option>)}
                  </optgroup>
                </select>

                <div className="flex gap-2">
                  <select name="qualification" value={formData.qualification} onChange={handleChange} required className={inputCls("qualification")}>
                    <option value="">Current Qualification</option>
                    <option value="High School">High School</option>
                    <option value="Diploma">Diploma</option>
                    <option value="Bachelor's">Bachelor's Degree</option>
                    <option value="Master's">Master's Degree</option>
                    <option value="PhD">PhD</option>
                    <option value="Other">Other</option>
                  </select>
                  <select name="experience" value={formData.experience} onChange={handleChange} required className={inputCls("experience")}>
                    <option value="">Experience Level</option>
                    <option value="No Experience">No Experience</option>
                    <option value="0-1 years">0–1 Years</option>
                    <option value="1-3 years">1–3 Years</option>
                    <option value="3-5 years">3–5 Years</option>
                    <option value="5+ years">5+ Years</option>
                  </select>
                </div>

                <textarea
                  name="notes" placeholder="Tell us your goal (optional)"
                  value={formData.notes} onChange={handleChange} rows={3}
                  className="w-full p-[9px] rounded-[8px] border border-[#ddd] text-sm resize-none"
                />

                <button
                  type="submit" disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-green-500 to-teal-500 hover:opacity-90 text-white py-3 rounded-lg font-semibold flex justify-center items-center gap-2 transition-all"
                >
                  {isSubmitting ? "Sending..." : "Get Free Career Guidance"} <FaArrowRight />
                </button>

                <p className="text-xs text-gray-400 text-center">Limited seats available for upcoming batch</p>
              </form>
            </>
          )}
        </div>

        {/* RIGHT - INFO PANEL */}
        <div className="w-full md:w-1/2 flex flex-col overflow-hidden">

          {/* Top half — photo with logo overlay */}
          <div className="relative h-52 md:h-64 shrink-0">
            <img
              src="/dialog-box.jpeg"
              alt="Students learning with expert trainer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Bottom half — white card */}
          <div className="flex flex-col flex-1 bg-white p-4 gap-2">
            <h3 className="text-sm font-bold text-[#01377d]">Why Choose Us?</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                { icon: <FaUsers />,       line1: '1000+ Students',          line2: 'Successfully Trained' },
                { icon: <FaUserTie />,     line1: 'Industry',                line2: 'Expert Trainers' },
                { icon: <FaBriefcase />,   line1: 'Placement Assistance &',  line2: 'Interview Support' },
                { icon: <FaLaptop />,      line1: 'Live Projects &',         line2: 'Real-Time Training' },
                { icon: <FaClock />,       line1: 'Flexible Timings @',      line2: 'Flexible Language' },
                { icon: <FaRupeeSign />,   line1: 'Affordable Fees',         line2: 'with Split Options' },
                { icon: <FaCalendarAlt />, line1: 'Weekend & Weekday',       line2: 'Batches Available' },
                { icon: <FaShieldAlt />,   line1: 'Your Data is 100%',       line2: 'Safe & Confidential' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-[#01377d] flex items-center justify-center text-white text-xs shrink-0">
                    {item.icon}
                  </div>
                  <div className="leading-tight">
                    <p className="text-xs font-semibold text-slate-800">{item.line1}</p>
                    <p className="text-xs text-slate-500">{item.line2}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <div className="pt-1 border-t border-slate-100 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1 text-xs text-slate-500">
                <FaCommentDots className="text-[#01377d] shrink-0" />
                <span>Have questions? Chat with us directly</span>
              </div>
              <a
                href="https://wa.me/918681026181"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 bg-green-500 hover:bg-green-600 text-white text-xs font-semibold py-1.5 px-3 rounded-full transition-all"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

        </div>
      </motion.div>
    </motion.div>
  );
};

export default ModalBooking;
