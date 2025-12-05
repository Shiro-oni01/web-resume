import styles from './blogs.css'

const Blogs = () => {
    return(
       <section className="blog">
        <div className="container">
          <div className="blog-header">
            <div>
              <p className="section-label">BLOGS</p>
              <h2 className="section-title white">Latest Blogs</h2>
            </div>
            <a href="#" className="view-all">View all →</a>
          </div>

          <div className="blog-list">
            {[
              "Design tips for designers, that cover everything you need",
              "How to build rapport with your web design clients",
              "Top 6 free website mockup tools 2021",
              "Logo design trends to avoid in 2021",
              "22 best UI design tools"
            ].map((title, i) => (
              <div key={i} className="blog-item">
                <div className="blog-meta">April 16, 2021 · {3 + i * 2} mins</div>
                <h3 className="blog-title">{title}</h3>
                <a href="#" className="read-article">Read the article →</a>
              </div>
            ))}
          </div>
        </div>
      </section>
    
    )
}
export default Blogs;