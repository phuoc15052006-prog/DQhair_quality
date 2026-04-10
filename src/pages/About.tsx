import { ShieldCheck, Heart, Globe } from 'lucide-react';

export default function About() {
  return (
    <div className="pb-20">
      {/* Hero */}
      <div className="bg-nude-50 py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">About DQ HAIR</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Empowering confidence through the world's most luxurious, ethically sourced Vietnamese raw hair.
          </p>
        </div>
      </div>

      {/* Story */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto space-y-6 text-center">
          <h2 className="font-serif text-3xl font-bold mb-8">Our Story</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Founded in the heart of Vietnam, DQ HAIR began with a simple yet powerful vision: to provide women globally with access to truly authentic, unprocessed raw hair. For years, the hair industry has been clouded by mixed blends and chemically processed extensions. We set out to change that.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            We travel to remote Vietnamese villages, building direct relationships with local women who have cared for their hair using traditional, natural methods for generations. By cutting out the middlemen, we not only ensure fair compensation for our donors but also guarantee that our customers receive 100% pure, cuticle-aligned hair that lasts for years.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Today, DQ HAIR is a trusted wholesale supplier for top-tier salons, stylists, and beauty enthusiasts across the US, Europe, and Africa. We don't just sell hair; we deliver a promise of elegance, durability, and integrity.
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="bg-black text-white py-20 mt-12">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl font-bold text-center mb-16">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-[#dcb914] rounded-full flex items-center justify-center text-black">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold">Ethical Sourcing</h3>
              <p className="text-gray-400">We source directly from willing donors, ensuring fair trade practices and supporting local communities in Vietnam.</p>
            </div>
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-[#dcb914] rounded-full flex items-center justify-center text-black">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold">Uncompromising Quality</h3>
              <p className="text-gray-400">No synthetic blends, no acid baths. Just 100% raw human hair with cuticles intact and facing the same direction.</p>
            </div>
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-[#dcb914] rounded-full flex items-center justify-center text-black">
                <Globe className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold">Global Trust</h3>
              <p className="text-gray-400">From wholesale distributors to individual buyers, we build long-term relationships based on transparency and reliability.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
