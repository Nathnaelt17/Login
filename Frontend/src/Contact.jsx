import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaPaperPlane } from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-br from-[#004777] via-slate-900 to-[#A30000] px-6 py-20 text-white sm:px-8 lg:px-12"
    >
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-[#FF7700]/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
            Contact Us
          </p>
          <h2 className="mb-5 text-4xl font-bold sm:text-5xl">
            Plan your next experience with us
          </h2>
          <p className="max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
            Reach out for custom travel planning, group bookings, and destination guidance. We will help you shape an unforgettable Ethiopian journey.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <FaPhoneAlt className="mb-3 text-xl text-[#FF7700]" />
              <p className="text-sm text-slate-300">Phone</p>
              <p className="mt-1 font-semibold">+251 900 123 456</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <FaEnvelope className="mb-3 text-xl text-[#FF7700]" />
              <p className="text-sm text-slate-300">Email</p>
              <p className="mt-1 font-semibold">hello@tourism.et</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
              <FaMapMarkerAlt className="mb-3 text-xl text-[#FF7700]" />
              <p className="text-sm text-slate-300">Office</p>
              <p className="mt-1 font-semibold">Addis Ababa, Ethiopia</p>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-md">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-2xl bg-[#FF7700] p-3 text-white">
              <FaPaperPlane />
            </div>
            <div>
              <h3 className="text-2xl font-bold">Send a message</h3>
              <p className="text-sm text-slate-300">We usually reply within one business day.</p>
            </div>
          </div>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your name"
              className="w-full rounded-xl border border-white/15 bg-white/90 px-4 py-3 text-slate-900 outline-none transition focus:border-[#FF7700] focus:ring-4 focus:ring-[#FF7700]/20"
            />
            <input
              type="email"
              placeholder="Email address"
              className="w-full rounded-xl border border-white/15 bg-white/90 px-4 py-3 text-slate-900 outline-none transition focus:border-[#FF7700] focus:ring-4 focus:ring-[#FF7700]/20"
            />
            <textarea
              rows="5"
              placeholder="Tell us what you are planning"
              className="w-full rounded-xl border border-white/15 bg-white/90 px-4 py-3 text-slate-900 outline-none transition focus:border-[#FF7700] focus:ring-4 focus:ring-[#FF7700]/20"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-[#FF7700] to-[#A30000] py-3 font-bold uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#FF7700]/30"
            >
              Send Inquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
