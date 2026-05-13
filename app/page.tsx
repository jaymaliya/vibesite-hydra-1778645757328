import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <span className="text-2xl font-bold text-primary font-heading">Hydra</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#benefits" className="text-text/70 hover:text-primary transition-colors">Benefits</a>
            <a href="#products" className="text-text/70 hover:text-primary transition-colors">Products</a>
            <a href="#testimonials" className="text-text/70 hover:text-primary transition-colors">Reviews</a>
            <Link href="/checkout" className="bg-primary text-white px-6 py-2.5 rounded-full hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5">
              Shop Now
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-background"></div>
        <div className="absolute top-20 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-primary/20 shadow-sm">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-text">10,000+ Happy Customers</span>
            </div>
            
            <h1 className="text-6xl lg:text-7xl font-bold text-text leading-tight font-heading">
              Stay Hydrated.<br />
              <span className="text-primary">Stay Unstoppable.</span>
            </h1>
            
            <p className="text-xl text-text/70 leading-relaxed max-w-xl">
              Premium water bottles designed for your active lifestyle. Track your hydration, fuel your performance, and make sustainability your superpower.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link href="/checkout" className="bg-primary text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-primary/90 transition-all hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-1 inline-flex items-center gap-2">
                Shop Now
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <a href="#benefits" className="bg-white text-primary px-8 py-4 rounded-xl text-lg font-semibold hover:bg-white/80 transition-all border-2 border-primary/20 hover:border-primary/40 hover:shadow-lg hover:-translate-y-1">
                Learn More
              </a>
            </div>
          </div>
          
          <div className="relative lg:h-[600px] flex items-center justify-center animate-float">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-2xl"></div>
            <img 
              src="/product-1.jpeg" 
              alt="Hydra Pro Bottle" 
              className="relative z-10 w-full max-w-md h-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent"></div>
        
        <svg className="absolute bottom-0 left-0 right-0 w-full" viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" fill="#F8FAFB"/>
        </svg>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-24 bg-background relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-5xl font-bold text-text font-heading">Why Choose Hydra</h2>
            <p className="text-xl text-text/70 max-w-2xl mx-auto">Experience the perfect blend of innovation, sustainability, and performance</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group bg-white/60 backdrop-blur-sm p-8 rounded-2xl border border-primary/10 hover:border-primary/30 transition-all hover:shadow-xl hover:-translate-y-2 duration-300">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">💧</div>
              <h3 className="text-2xl font-bold text-text mb-3 font-heading">Smart Hydration Tracking</h3>
              <p className="text-text/70 leading-relaxed">Built-in markers help you stay on top of your daily water intake and build sustainable wellness habits.</p>
            </div>
            
            <div className="group bg-white/60 backdrop-blur-sm p-8 rounded-2xl border border-primary/10 hover:border-primary/30 transition-all hover:shadow-xl hover:-translate-y-2 duration-300">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">❄️</div>
              <h3 className="text-2xl font-bold text-text mb-3 font-heading">Temperature Control</h3>
              <p className="text-text/70 leading-relaxed">Double-wall insulation keeps cold drinks cold for 24 hours and hot drinks hot for 12 hours.</p>
            </div>
            
            <div className="group bg-white/60 backdrop-blur-sm p-8 rounded-2xl border border-primary/10 hover:border-primary/30 transition-all hover:shadow-xl hover:-translate-y-2 duration-300">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">🌿</div>
              <h3 className="text-2xl font-bold text-text mb-3 font-heading">100% Sustainable Materials</h3>
              <p className="text-text/70 leading-relaxed">Crafted from recycled plastic and biodegradable components that don't compromise on quality.</p>
            </div>
            
            <div className="group bg-white/60 backdrop-blur-sm p-8 rounded-2xl border border-primary/10 hover:border-primary/30 transition-all hover:shadow-xl hover:-translate-y-2 duration-300">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">⚡</div>
              <h3 className="text-2xl font-bold text-text mb-3 font-heading">Leakproof & Durable</h3>
              <p className="text-text/70 leading-relaxed">Military-grade construction withstands your toughest workouts and adventures without a single drop wasted.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section id="products" className="py-24 bg-gradient-to-b from-background to-primary/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-5xl font-bold text-text font-heading">Meet Hydra Pro</h2>
            <p className="text-xl text-text/70 max-w-2xl mx-auto">Your ultimate hydration companion</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
              <img 
                src="/product-2.jpeg" 
                alt="Hydra Pro Bottle" 
                className="relative z-10 w-full h-auto rounded-3xl shadow-2xl group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            
            <div className="space-y-6">
              <div className="inline-block bg-accent/10 text-accent px-4 py-2 rounded-full font-semibold text-sm">
                FLAGSHIP PRODUCT
              </div>
              
              <h3 className="text-4xl font-bold text-text font-heading">Hydra Pro Bottle</h3>
              
              <p className="text-lg text-text/70 leading-relaxed">
                Our flagship water bottle combines premium materials with smart hydration tracking to keep you accountable and energized. With double-wall insulation, eco-friendly construction, and a sleek design, it's the only bottle you'll ever need.
              </p>
              
              <div className="flex items-baseline gap-3">
                <span className="text-5xl font-bold text-primary font-heading">₹2,499</span>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-text/70">
                  <svg className="w-5 h-5 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>24-hour cold retention</span>
                </div>
                <div className="flex items-center gap-3 text-text/70">
                  <svg className="w-5 h-5 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Built-in hydration markers</span>
                </div>
                <div className="flex items-center gap-3 text-text/70">
                  <svg className="w-5 h-5 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>100% sustainable & BPA-free</span>
                </div>
              </div>
              
              <Link href="/checkout" className="inline-flex items-center gap-3 bg-primary text-white px-10 py-4 rounded-xl text-lg font-semibold hover:bg-primary/90 transition-all hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-1">
                Buy Now
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-5xl font-bold text-text font-heading">Designed for Your Life</h2>
            <p className="text-xl text-text/70 max-w-2xl mx-auto">Simple. Effective. Sustainable.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="relative">
              <div className="bg-white/60 backdrop-blur-sm p-8 rounded-2xl border border-primary/10 hover:border-primary/30 transition-all hover:shadow-xl space-y-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center text-white text-2xl font-bold">1</div>
                <h3 className="text-2xl font-bold text-text font-heading">Fill & Track</h3>
                <p className="text-text/70 leading-relaxed">Fill your Hydra bottle and use the built-in markers to monitor your intake throughout the day.</p>
              </div>
              <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary to-secondary"></div>
            </div>
            
            <div className="relative">
              <div className="bg-white/60 backdrop-blur-sm p-8 rounded-2xl border border-primary/10 hover:border-primary/30 transition-all hover:shadow-xl space-y-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center text-white text-2xl font-bold">2</div>
                <h3 className="text-2xl font-bold text-text font-heading">Stay Cool</h3>
                <p className="text-text/70 leading-relaxed">Enjoy perfectly chilled water all day with our advanced double-wall insulation technology.</p>
              </div>
              <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary to-secondary"></div>
            </div>
            
            <div className="bg-white/60 backdrop-blur-sm p-8 rounded-2xl border border-primary/10 hover:border-primary/30 transition-all hover:shadow-xl space-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center text-white text-2xl font-bold">3</div>
              <h3 className="text-2xl font-bold text-text font-heading">Perform Better</h3>
              <p className="text-text/70 leading-relaxed">Feel the difference proper hydration makes in your workouts, focus, and daily energy levels.</p>
            </div>
          </div>
          
          <div className="mt-16 grid md:grid-cols-2 gap-8">
            <div className="relative h-96 rounded-2xl overflow-hidden group">
              <img 
                src="/product-3.jpeg" 
                alt="Hydra in action" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden group">
              <img 
                src="/product-4.jpeg" 
                alt="Hydra lifestyle" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-gradient-to-b from-background to-primary/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-5xl font-bold text-text font-heading">Loved by Thousands</h2>
            <p className="text-xl text-text/70 max-w-2xl mx-auto">Real stories from real people</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-primary/10 hover:border-primary/30 transition-all hover:shadow-xl space-y-6">
              <div className="flex gap-1">
                {[1,2,3,4,5].map((star) => (
                  <svg key={star} className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-text/80 leading-relaxed italic">"Hydra transformed how I approach my fitness routine. I'm actually hitting my water intake goals now, and the bottle looks incredible at the gym."</p>
              <div>
                <div className="font-semibold text-text">Priya</div>
                <div className="text-sm text-text/60">Mumbai</div>
              </div>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-primary/10 hover:border-primary/30 transition-all hover:shadow-xl space-y-6">
              <div className="flex gap-1">
                {[1,2,3,4,5].map((star) => (
                  <svg key={star} className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-text/80 leading-relaxed italic">"Best investment for my health. The insulation is unreal, and knowing it's eco-friendly makes me feel good about my choice."</p>
              <div>
                <div className="font-semibold text-text">Rahul</div>
                <div className="text-sm text-text/60">Delhi</div>
              </div>
            </div>
            
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-primary/10 hover:border-primary/30 transition-all hover:shadow-xl space-y-6">
              <div className="flex gap-1">
                {[1,2,3,4,5].map((star) => (
                  <svg key={star} className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-text/80 leading-relaxed italic">"I've tried dozens of water bottles. Hydra is the only one that's held up to my intense training while looking premium. Worth every penny."</p>
              <div>
                <div className="font-semibold text-text">Anita</div>
                <div className="text-sm text-text/60">Ahmedabad</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary to-secondary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,50 Q25,30 50,50 T100,50 L100,100 L0,100 Z" fill="white"/>
          </svg>
        </div>
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 space-y-8">
          <h2 className="text-5xl lg:text-6xl font-bold text-white font-heading">Ready to Transform Your Hydration?</h2>
          <p className="text-2xl text-white/90 max-w-2xl mx-auto">Join thousands who've made Hydra their daily companion</p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/checkout" className="bg-white text-primary px-10 py-5 rounded-xl text-lg font-semibold hover:bg-white/90 transition-all hover:shadow-2xl hover:-translate-y-1 inline-flex items-center gap-3">
              Shop Hydra Pro - ₹2,499
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
          
          <div className="pt-8 flex flex-wrap justify-center gap-8 text-white/80 text-sm">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Free shipping
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              30-day returns
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Lifetime warranty
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-text py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start mb-12">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <span className="text-3xl font-bold text-white font-heading">Hydra</span>
              </div>
              <p className="text-white/70 leading-relaxed max-w-md">
                Hydra exists to empower health-conscious individuals to stay hydrated, perform better, and make mindful choices for themselves and the planet.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-white font-semibold mb-4">Shop</h4>
                <ul className="space-y-2 text-white/70">
                  <li><Link href="/checkout" className="hover:text-white transition-colors">Hydra Pro</Link></li>
                  <li><a href="#" className="hover:text-white transition-colors">Accessories</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4">Support</h4>
                <ul className="space-y-2 text-white/70">
                  <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Shipping</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/60 text-sm">
            <p>&copy; 2024 Hydra. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </main>
  );
}