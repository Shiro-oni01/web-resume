
import './service.css'
function Service(){
    return(
   <section className="services">
        <div className="container">
          <p className="section-label">SERVICES</p>
          <h2 className="section-title">
            Design that solves problems,<br />
            one product at a time.
          </h2>

          <div className="services-grid">
            {[
              { icon: "◐", title: "Product Design", desc: "Creating intuitive interfaces" },
              { icon: "▶", title: "UX Research", desc: "Understanding user needs" },
              { icon: "☕", title: "Branding", desc: "Building strong identities" }
            ].map((s, i) => (
              <div key={i} className="service-card">
                <div className="service-icon">{s.icon}</div>
                <h3 className="service-title">{s.title}</h3>
                <p className="service-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
}
export default Service