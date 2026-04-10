export default function Contact() {
  return (
    <div className="container mx-auto px-4 py-20 text-center">
      <h1 className="font-serif text-4xl font-bold mb-4">Contact Us</h1>
      <p className="text-lg mb-8">Get in touch with us via WhatsApp or Email.</p>
      <div className="flex justify-center gap-4">
        <a href="https://wa.me/84964882195" target="_blank" rel="noopener noreferrer" className="bg-green-500 text-white px-6 py-3 rounded-md font-medium hover:bg-green-600 transition-colors">
          Chat on WhatsApp
        </a>
        <a href="mailto:admin@dqhairvn.com" className="bg-black text-white px-6 py-3 rounded-md font-medium hover:bg-gray-800 transition-colors">
          Email Us
        </a>
      </div>
    </div>
  );
}
