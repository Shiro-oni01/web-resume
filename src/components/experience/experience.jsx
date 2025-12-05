import './experience.css'

function Experience(){

    return(
<section className="experience">
        <div className="container experience-grid">
          <div className="experience-col">
            <h3 className="experience-heading">🎓 Education</h3>

            {[
              { title: "Stanford University", desc: "MSc (Human Computer Interaction)", year: "2013-2015" },
              { title: "MIT Summer School", desc: "UX Training Bootcamp", year: "2013-2014" },
              { title: "California State University", desc: "BSc in Software Engineering", year: "2009-2012" }
            ].map((e, i) => (
              <div key={i} className="experience-item">
                <h4 className="experience-title">{e.title}</h4>
                <p className="experience-desc">{e.desc}</p>
                <span className="experience-year">{e.year}</span>
              </div>
            ))}
          </div>

          <div className="experience-col">
            <h3 className="experience-heading">💼 Work Experience</h3>

            {[
              { title: "SpaceFleet", desc: "Senior Product Designer", year: "April 2019 - Current" },
              { title: "MusicMash", desc: "Information Architect", year: "April 2016 - May 2017" },
              { title: "Kingdom", desc: "UI Designer", year: "April 2016 - May 2017" }
            ].map((w, i) => (
              <div key={i} className="experience-item">
                <h4 className="experience-title">{w.title}</h4>
                <p className="experience-desc">{w.desc}</p>
                <span className="experience-year">{w.year}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );

}
export default Experience