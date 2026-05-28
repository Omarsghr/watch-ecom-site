export default function Page() {
  return (
    <>
      {/* Luxury Hero Section */}
      <section className="luxury-hero">
        <div className="luxury-hero-content">
          <p className="text-luxury-subtitle animate-luxury-fade-in">
            Timeless Elegance Since 1892
          </p>
          <h1 className="luxury-shimmer animate-luxury-fade-in animate-delay-100">
            LUXE
          </h1>
          <p className="text-luxury-subtitle mb-xl animate-luxury-fade-in animate-delay-200" style={{ textTransform: 'none', fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
            Discover the world&apos;s most exquisite timepieces. Each watch tells a story of precision, craftsmanship, and timeless sophistication.
          </p>
          <div className="flex gap-md justify-center animate-luxury-fade-in animate-delay-300">
            <button className="btn-luxury-primary">Explore Collection</button>
            <button className="btn-luxury">Book Consultation</button>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="luxury-section">
        <div className="luxury-container">
          <div className="text-center mb-xl">
            <p className="text-luxury-subtitle mb-md">Featured Collection</p>
            <h2>Masterpieces of Horology</h2>
            <p className="text-luxury-subtitle" style={{ textTransform: 'none', fontSize: '1rem', opacity: 0.7, maxWidth: '700px', margin: '1rem auto 0' }}>
              Handpicked selections from the world&apos;s most prestigious watchmakers
            </p>
          </div>

          <div className="luxury-grid luxury-grid-3">
            {/* Product Card 1 */}
            <div className="product-card">
              <div className="product-card-image">
                <div style={{ 
                  width: '100%', 
                  height: '100%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
                  fontSize: '3rem'
                }}>
                  ⌚
                </div>
              </div>
              <div className="product-card-content">
                <p className="text-luxury-subtitle mb-sm" style={{ fontSize: '0.75rem' }}>
                  Swiss Automatic
                </p>
                <h3 className="product-title">Royal Oak Chronograph</h3>
                <p style={{ color: 'var(--luxury-text-secondary)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                  Iconic octagonal bezel with integrated bracelet. 41mm stainless steel case.
                </p>
                <div className="flex justify-between items-center">
                  <span className="product-price">$45,000</span>
                  <button className="btn-luxury-ghost" style={{ padding: '0.5rem 1.5rem', fontSize: '0.75rem' }}>
                    View Details
                  </button>
                </div>
              </div>
            </div>

            {/* Product Card 2 */}
            <div className="product-card">
              <div className="product-card-image">
                <div style={{ 
                  width: '100%', 
                  height: '100%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
                  fontSize: '3rem'
                }}>
                  ⌚
                </div>
              </div>
              <div className="product-card-content">
                <p className="text-luxury-subtitle mb-sm" style={{ fontSize: '0.75rem' }}>
                  Perpetual Calendar
                </p>
                <h3 className="product-title">Nautilus Complications</h3>
                <p style={{ color: 'var(--luxury-text-secondary)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                  Moon phase display with perpetual calendar. 18k rose gold case.
                </p>
                <div className="flex justify-between items-center">
                  <span className="product-price">$125,000</span>
                  <button className="btn-luxury-ghost" style={{ padding: '0.5rem 1.5rem', fontSize: '0.75rem' }}>
                    View Details
                  </button>
                </div>
              </div>
            </div>

            {/* Product Card 3 */}
            <div className="product-card">
              <div className="product-card-image">
                <div style={{ 
                  width: '100%', 
                  height: '100%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
                  fontSize: '3rem'
                }}>
                  ⌚
                </div>
              </div>
              <div className="product-card-content">
                <p className="text-luxury-subtitle mb-sm" style={{ fontSize: '0.75rem' }}>
                  Tourbillon Movement
                </p>
                <h3 className="product-title">Grand Complications</h3>
                <p style={{ color: 'var(--luxury-text-secondary)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
                  Hand-wound tourbillon with minute repeater. Limited edition of 50.
                </p>
                <div className="flex justify-between items-center">
                  <span className="product-price">$285,000</span>
                  <button className="btn-luxury-ghost" style={{ padding: '0.5rem 1.5rem', fontSize: '0.75rem' }}>
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Luxury Divider */}
      <div className="luxury-container">
        <div className="luxury-divider"></div>
      </div>

      {/* Brand Story Section */}
      <section className="luxury-section-sm">
        <div className="luxury-container">
          <div className="luxury-grid luxury-grid-2" style={{ alignItems: 'center' }}>
            <div>
              <p className="text-luxury-subtitle mb-md">Our Heritage</p>
              <h2 className="mb-lg">Crafting Time Since 1892</h2>
              <p style={{ color: 'var(--luxury-text-secondary)', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                For over a century, LUXE has been at the forefront of horological innovation. 
                Each timepiece is a testament to our unwavering commitment to precision, 
                artistry, and timeless design.
              </p>
              <p style={{ color: 'var(--luxury-text-secondary)', lineHeight: '1.8', marginBottom: '2rem' }}>
                Our master watchmakers combine traditional Swiss craftsmanship with 
                cutting-edge technology to create watches that transcend generations.
              </p>
              <button className="btn-luxury">Discover Our Story</button>
            </div>
            <div className="luxury-card luxury-parallax">
              <div style={{ 
                aspectRatio: '4/3', 
                background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '5rem'
              }}>
                🏛️
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="luxury-section" style={{ background: 'var(--luxury-charcoal)' }}>
        <div className="luxury-container">
          <div className="text-center mb-xl">
            <p className="text-luxury-subtitle mb-md">The LUXE Experience</p>
            <h2>Unparalleled Excellence</h2>
          </div>

          <div className="luxury-grid luxury-grid-4">
            <div className="luxury-card text-center">
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🔒</div>
              <h4 className="mb-sm">Authenticity Guaranteed</h4>
              <p style={{ color: 'var(--luxury-text-secondary)', fontSize: '0.875rem' }}>
                Every timepiece comes with official certification and lifetime authenticity guarantee.
              </p>
            </div>

            <div className="luxury-card text-center">
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🌍</div>
              <h4 className="mb-sm">Global Concierge</h4>
              <p style={{ color: 'var(--luxury-text-secondary)', fontSize: '0.875rem' }}>
                24/7 white-glove service and complimentary worldwide shipping with insurance.
              </p>
            </div>

            <div className="luxury-card text-center">
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>⚙️</div>
              <h4 className="mb-sm">Lifetime Service</h4>
              <p style={{ color: 'var(--luxury-text-secondary)', fontSize: '0.875rem' }}>
                Complimentary maintenance and servicing by certified master watchmakers.
              </p>
            </div>

            <div className="luxury-card text-center">
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>💎</div>
              <h4 className="mb-sm">Bespoke Customization</h4>
              <p style={{ color: 'var(--luxury-text-secondary)', fontSize: '0.875rem' }}>
                Personalize your timepiece with exclusive engravings and custom details.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="luxury-section">
        <div className="luxury-container">
          <div className="luxury-card text-center" style={{ maxWidth: '700px', margin: '0 auto' }}>
            <p className="text-luxury-subtitle mb-md">Stay Connected</p>
            <h2 className="mb-lg">Join Our Exclusive Circle</h2>
            <p style={{ color: 'var(--luxury-text-secondary)', marginBottom: '2rem' }}>
              Be the first to discover new collections, private sales, and horological insights.
            </p>
            <div className="flex gap-md" style={{ maxWidth: '500px', margin: '0 auto' }}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="luxury-input"
                style={{ flex: 1 }}
              />
              <button className="btn-luxury-primary" style={{ whiteSpace: 'nowrap' }}>
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: 'var(--luxury-black)', borderTop: '1px solid var(--luxury-border)' }}>
        <div className="luxury-container" style={{ padding: '4rem var(--space-lg) 2rem' }}>
          <div className="luxury-grid luxury-grid-4 mb-xl">
            <div>
              <h3 className="luxury-shimmer mb-md" style={{ fontSize: '1.5rem' }}>LUXE</h3>
              <p style={{ color: 'var(--luxury-text-secondary)', fontSize: '0.875rem' }}>
                Timeless elegance and precision craftsmanship since 1892.
              </p>
            </div>
            <div>
              <h6 className="mb-md">Collections</h6>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                <li style={{ marginBottom: '0.5rem' }}>
                  <a href="#" className="luxury-nav-link" style={{ padding: 0 }}>Dress Watches</a>
                </li>
                <li style={{ marginBottom: '0.5rem' }}>
                  <a href="#" className="luxury-nav-link" style={{ padding: 0 }}>Sport Watches</a>
                </li>
                <li style={{ marginBottom: '0.5rem' }}>
                  <a href="#" className="luxury-nav-link" style={{ padding: 0 }}>Complications</a>
                </li>
                <li style={{ marginBottom: '0.5rem' }}>
                  <a href="#" className="luxury-nav-link" style={{ padding: 0 }}>Limited Editions</a>
                </li>
              </ul>
            </div>
            <div>
              <h6 className="mb-md">Services</h6>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                <li style={{ marginBottom: '0.5rem' }}>
                  <a href="#" className="luxury-nav-link" style={{ padding: 0 }}>Private Consultation</a>
                </li>
                <li style={{ marginBottom: '0.5rem' }}>
                  <a href="#" className="luxury-nav-link" style={{ padding: 0 }}>Watch Servicing</a>
                </li>
                <li style={{ marginBottom: '0.5rem' }}>
                  <a href="#" className="luxury-nav-link" style={{ padding: 0 }}>Authentication</a>
                </li>
                <li style={{ marginBottom: '0.5rem' }}>
                  <a href="#" className="luxury-nav-link" style={{ padding: 0 }}>Trade-In Program</a>
                </li>
              </ul>
            </div>
            <div>
              <h6 className="mb-md">Contact</h6>
              <p style={{ color: 'var(--luxury-text-secondary)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                +1 (555) 123-4567
              </p>
              <p style={{ color: 'var(--luxury-text-secondary)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                concierge@luxewatches.com
              </p>
              <p style={{ color: 'var(--luxury-text-secondary)', fontSize: '0.875rem' }}>
                Fifth Avenue, New York
              </p>
            </div>
          </div>
          
          <div className="luxury-divider" style={{ margin: '2rem 0' }}></div>
          
          <div className="flex justify-between items-center" style={{ flexWrap: 'wrap', gap: '1rem' }}>
            <p style={{ color: 'var(--luxury-text-secondary)', fontSize: '0.875rem' }}>
              © 2026 LUXE. All rights reserved.
            </p>
            <div className="flex gap-md">
              <a href="#" className="luxury-nav-link" style={{ padding: '0.5rem' }}>Privacy</a>
              <a href="#" className="luxury-nav-link" style={{ padding: '0.5rem' }}>Terms</a>
              <a href="#" className="luxury-nav-link" style={{ padding: '0.5rem' }}>Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
