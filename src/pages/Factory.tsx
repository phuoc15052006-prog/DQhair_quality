export default function Factory() {
  return (
    <div className="pb-20">
      {/* Hero */}
      <div className="bg-nude-50 py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Our Factory</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Where traditional craftsmanship meets modern precision. Take a look inside our state-of-the-art manufacturing facility in Vietnam.
          </p>
        </div>
      </div>

      {/* Intro */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto space-y-6 text-center">
          <h2 className="font-serif text-3xl font-bold mb-8">Direct From The Source</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Unlike many brands that act as middlemen, DQ HAIR owns and operates its own manufacturing facility. This vertical integration is our greatest strength. It allows us to maintain absolute control over every single bundle, closure, and wig that bears our name.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our factory employs over 150 skilled artisans who have dedicated their lives to the art of hair making. By combining their meticulous hand-craftsmanship with advanced sewing and steaming technology, we produce hair extensions that are secure, shed-free, and stunningly beautiful.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Because you are buying directly from the factory, you receive premium luxury hair at unbeatable wholesale prices.
          </p>
        </div>
      </div>

      {/* Process */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl font-bold text-center mb-16">Our 5-Step Quality Control Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {[
              { step: "01", title: "Sourcing & Sorting", desc: "Raw hair is collected directly from donors and meticulously sorted by length, texture, and color." },
              { step: "02", title: "Gentle Cleansing", desc: "Hair is washed multiple times using organic, chemical-free shampoos to preserve the natural cuticles." },
              { step: "03", title: "Wefting", desc: "Using advanced triple-head sewing machines, we create ultra-thin, reinforced wefts to prevent shedding." },
              { step: "04", title: "Styling & Steaming", desc: "Textures like deep wave or curly are achieved using high-temperature steam only—never harsh chemicals." },
              { step: "05", title: "Final Inspection", desc: "Every bundle is weighed, measured, and inspected for softness, shine, and strength before shipping." }
            ].map((item, i) => (
              <div key={i} className="bg-nude-50 p-6 rounded-lg border hover:shadow-md transition-shadow">
                <div className="text-4xl font-serif font-bold text-[#dcb914] mb-4">{item.step}</div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Wholesale CTA */}
      <div className="container mx-auto px-4 mt-12">
        <div className="bg-black text-white rounded-2xl p-12 text-center">
          <h2 className="font-serif text-3xl font-bold mb-4">Looking for a Reliable Wholesale Partner?</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            We have the capacity to fulfill large wholesale orders with consistent quality and fast global shipping. Partner with the factory directly.
          </p>
          <a href="https://wa.me/84964882195" target="_blank" rel="noopener noreferrer" className="inline-block bg-[#dcb914] text-white px-8 py-4 rounded-md font-bold hover:bg-[#c2a311] transition-colors">
            Contact Wholesale Department
          </a>
        </div>
      </div>
    </div>
  );
}
