// src/pages/Contact.jsx
function Contact() {
  return (
    <section id="contact" className="py-24 px-8 w-full">
      <h2 className="text-4xl font-bold mb-12 text-center text-white">
        Contact
      </h2>
      <div className="bg-white p-12 rounded-xl shadow-lg w-full max-w-xl mx-auto transform hover:scale-105 hover:shadow-2xl transition text-center space-y-4">
        <p>
          Email:{" "}
          <a
            href="mailto:floresfralph@gmail.com"
            className="text-sky-500 hover:underline"
          >
            floresfralph@gmail.com
          </a>
        </p>
        <p>
          GitHub:{" "}
          <a
            href="https://github.com/Ralph1205"
            target="_blank"
            className="text-sky-500 hover:underline"
          >
            github.com/Ralph1205
          </a>
        </p>
      </div>
    </section>
  );
}

export default Contact;
