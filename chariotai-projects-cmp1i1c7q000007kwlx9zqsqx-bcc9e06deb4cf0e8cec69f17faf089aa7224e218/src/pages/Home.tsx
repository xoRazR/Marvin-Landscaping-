import { motion } from "framer-motion";
import { Star, Leaf, Hammer, ChevronRight, Phone } from "lucide-react";

export default function Home() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.pexels.com/photos/8134748/pexels-photo-8134748.jpeg?auto=compress&cs=tinysrgb&h=1080&w=1920" 
            alt="Luxury home exterior with landscaping" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-stone-950/60" />
        </div>
        
        <div className="container relative z-10 mx-auto px-6 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 text-sm font-semibold tracking-wider uppercase mb-6">
              Expert Craftsmanship & Design
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Elevate Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">Outdoors</span>
            </h1>
            <p className="text-xl md:text-2xl text-stone-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Premium landscaping and custom masonry tailored to your lifestyle. We build beauty that lasts generations.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <a href="#contact" className="w-full sm:w-auto px-8 py-4 bg-amber-500 hover:bg-amber-600 text-stone-950 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg shadow-amber-500/30 flex items-center justify-center">
                Get a Free Estimate
                <ChevronRight className="ml-2 w-5 h-5" />
              </a>
              <a href="#portfolio" className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-full font-bold text-lg backdrop-blur-sm transition-all flex items-center justify-center">
                View Our Work
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About / Quick Intro */}
      <section id="about" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn}>
              <h2 className="text-sm font-bold text-amber-600 tracking-widest uppercase mb-2">About Us</h2>
              <h3 className="text-4xl font-bold text-stone-900 mb-6 leading-tight">Crafting Perfect Spaces, On Time & On Budget</h3>
              <p className="text-stone-600 text-lg mb-6 leading-relaxed">
                Led by Marvin, our team brings passion and precision to every project. From meticulously laid stone walls to lush, vibrant landscaping, we treat your property with the respect it deserves.
              </p>
              <p className="text-stone-600 text-lg mb-8 leading-relaxed">
                Our clients love us for our clean work sites, transparent pricing, and professional execution. Whether it's repairing a garage foundation or building your dream deck, we do it right the first time.
              </p>
              <div className="flex items-center space-x-4">
                <div className="bg-stone-100 p-4 rounded-full">
                  <Phone className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm text-stone-500 font-medium">Call for immediate service</p>
                  <p className="text-xl font-bold text-stone-900">(508) 667-5507</p>
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-amber-500 rounded-2xl transform translate-x-4 translate-y-4 -z-10"></div>
              <img 
                src="https://images.pexels.com/photos/8583822/pexels-photo-8583822.jpeg?auto=compress&cs=tinysrgb&h=800&w=600" 
                alt="Beautiful patio and garden" 
                className="rounded-2xl shadow-xl w-full h-auto object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-stone-950 text-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-amber-500 tracking-widest uppercase mb-2">Our Expertise</h2>
            <h3 className="text-4xl font-bold mb-6">Comprehensive Outdoor Solutions</h3>
            <p className="text-stone-400 text-lg">We combine the delicate art of landscaping with the robust science of masonry to completely transform your property.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Leaf className="w-8 h-8" />,
                title: "Landscape Design",
                desc: "Custom planting, garden design, and lawn care to breathe life into your exterior spaces.",
                img: "https://images.pexels.com/photos/31291000/pexels-photo-31291000.png?auto=compress&cs=tinysrgb&h=400&w=400"
              },
              {
                icon: <Hammer className="w-8 h-8" />,
                title: "Custom Masonry",
                desc: "Expert stonework, retaining walls, walkways, and patios built with enduring strength.",
                img: "https://images.pexels.com/photos/35296794/pexels-photo-35296794.jpeg?auto=compress&cs=tinysrgb&h=400&w=400"
              },
              {
                icon: <Hammer className="w-8 h-8" />,
                title: "Decks & Patios",
                desc: "Beautiful wooden decks and paved patios designed for relaxation and entertainment.",
                img: "https://images.pexels.com/photos/10450058/pexels-photo-10450058.jpeg?auto=compress&cs=tinysrgb&h=400&w=400"
              },
              {
                icon: <Hammer className="w-8 h-8" />,
                title: "Repairs & Restorations",
                desc: "Specialized in garage repairs, foundation plastering, and structural stone restoration.",
                img: "https://images.pexels.com/photos/5557046/pexels-photo-5557046.jpeg?auto=compress&cs=tinysrgb&h=400&w=400"
              }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-stone-900 rounded-2xl overflow-hidden group hover:-translate-y-2 transition-transform duration-300 border border-stone-800"
              >
                <div className="h-48 overflow-hidden">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-8">
                  <div className="text-amber-500 mb-4">{service.icon}</div>
                  <h4 className="text-xl font-bold mb-3">{service.title}</h4>
                  <p className="text-stone-400 leading-relaxed">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-24 bg-stone-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-amber-600 tracking-widest uppercase mb-2">Client Testimonials</h2>
            <h3 className="text-4xl font-bold text-stone-900 mb-6">Loved by Our Community</h3>
            <p className="text-stone-600 text-lg">Don't just take our word for it. See what our satisfied customers have to say about our work.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Crappy Shooter",
                text: "I hired Marvin to repair the garage, the job was really clean and on a price that was on my budget... he is a nice and responsible guy. A pleasure to give him the job.",
                time: "A year ago"
              },
              {
                name: "Kevin Luna",
                text: "I hired Marvin and his team to build a stone wall on the surroundings of my house and I got to say they did a nice job on it and on the time we agreed. Hopefully we could work again.",
                time: "A year ago"
              },
              {
                name: "Ceasar Alfonso",
                text: "I hired Marvin Landscaping for a project and highly recommend them. They were punctual, offered very good prices, and proved to be very professional. They built a deck... turned out beautifully.",
                time: "3 weeks ago"
              },
              {
                name: "Holly Hendricks",
                text: "Hardworking, on time and very professional. I have used Marvin for two jobs now and I am very pleased with his work!",
                time: "3 weeks ago"
              },
              {
                name: "Bety Mendoza",
                text: "I highly recommend them-very responsible and great prices. Services: Stone work...",
                time: "3 weeks ago"
              },
              {
                name: "Bayron Aquino",
                text: "Thank you so much Marvin you do a good job I recommend everybody this company is very good.",
                time: "2 years ago"
              }
            ].map((review, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 flex flex-col h-full"
              >
                <div className="flex text-amber-400 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-stone-600 mb-6 flex-grow italic">"{review.text}"</p>
                <div className="mt-auto">
                  <p className="font-bold text-stone-900">{review.name}</p>
                  <p className="text-sm text-stone-400">{review.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.pexels.com/photos/37394293/pexels-photo-37394293.jpeg?auto=compress&cs=tinysrgb&h=1080&w=1920" 
            alt="Stone wall" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-stone-900/80" />
        </div>
        
        <div className="container relative z-10 mx-auto px-6 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto bg-white/10 backdrop-blur-md p-12 rounded-3xl border border-white/20"
          >
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform Your Property?</h2>
            <p className="text-stone-300 text-xl mb-10">
              Contact Marvin and his professional team today for a free consultation and estimate. Let's bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <a href="tel:+15086675507" className="w-full sm:w-auto px-8 py-4 bg-amber-500 hover:bg-amber-600 text-stone-950 rounded-full font-bold text-lg transition-all flex items-center justify-center">
                <Phone className="mr-2 w-5 h-5" />
                Call (508) 667-5507
              </a>
              <a href="mailto:contact@marvinlandscaping.com" className="w-full sm:w-auto px-8 py-4 bg-transparent hover:bg-white/10 text-white border-2 border-white rounded-full font-bold text-lg transition-all flex items-center justify-center">
                Email Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}