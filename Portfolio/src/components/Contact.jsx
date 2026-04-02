function Contact() {
  return (
    <section
      id="contact"
      className="py-20 px-6 
      bg-gradient-to-br from-indigo-200 via-pink-100 to-purple-100 
      dark:from-gray-950 dark:via-indigo-950 dark:to-gray-900 "
    >
      <div className="max-w-4xl mx-auto text-center">

        <h2 className="text-3xl font-bold text-indigo-600">
          Contact Me
        </h2>

        <p className="mt-4 text-gray-600 dark:text-gray-300">
          Feel free to reach out for collaborations or opportunities.
        </p>

        {/* ✅ FIXED FORM */}
        <form 
          action="https://formspree.io/f/YOUR_ID" 
          method="POST"
          className="mt-6 space-y-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full p-3 rounded-lg border dark:bg-gray-800 dark:text-white"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="w-full p-3 rounded-lg border dark:bg-gray-800 dark:text-white"
          />

          <textarea
            name="message"
            placeholder="Message"
            required
            className="w-full p-3 rounded-lg border dark:bg-gray-800 dark:text-white"
          ></textarea>

          <button className="px-6 py-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600">
            Send Message
          </button>
        </form>

      </div>
    </section>
  );
}

export default Contact;