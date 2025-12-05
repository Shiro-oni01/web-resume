import React, { useState } from "react";
import "./App.css";
import Header from './components/header/header'
import Hero from './components/hero/hero'
import Companies from './components/company/company'
import Service from './components/service/service'
import Project from "./components/projects/projects";
import Blogs from "./components/blogs/blogs"
import About from "./components/About/About";
import Experience from "./components/experience/experience";
import Footer from "./components/footer/footer";


function App() {
  const [activeFaq, setActiveFaq] = useState(null);

  return (
    <div className="app">
      <Header/>
      <Hero/>
      <Companies/>
      <Service/>
      <Project/>
      <Blogs/>
      <About/>
      <Experience/>

     
     <section className="faq">
        <div className="container">
          <p className="section-label white">FAQ</p>
          <h2 className="section-title white">Frequently asked questions</h2>

          <div className="faq-grid">
            {[
              "What type of projects do you take on?",
              "What is your hourly rate?",
              "What time-zone do you work in?",
              "What is the typical timeline for a project?",
              "How do you charge for projects?",
              "What does your design process look like?",
              "What metrics do you use to measure success?",
              "What if I need help after the project is complete?"
            ].map((q, i) => (
              <div
                key={i}
                className="faq-item"
                onClick={() => setActiveFaq(activeFaq === i ? null : i)}
              >
                <span>{q}</span>
                <span className="faq-icon">{activeFaq === i ? "−" : "+"}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="cta">
        <div className="container">
          <h2 className="cta-title">
            Ready to make something kickass?<br />
            <span className="blue-text">Let's get on a call.</span>
          </h2>
        </div>
      </section>

    <Footer/>
    

    </div>
  );
}

export default App;
