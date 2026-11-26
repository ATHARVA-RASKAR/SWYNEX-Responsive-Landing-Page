import React from "react";
import { FaRocket, FaMobileAlt, FaCode } from "react-icons/fa";

function Features(){
    const features=[
        {
            icon: <FaMobileAlt />,
            title:"Responsive Design",
            text:"Works perfectly on all devices."
        },
        {   
            icon: <FaCode />,
            title: "Clean Code",
            text: "Built with reusable React components and modern best practices.",
        },
        {
            icon: <FaRocket />,
            title: "Fast Performance",
            text: "Optimized for speed and efficiency."
        }
    ];
    return(
        <section className="features" id="features">
            <h2 data-aos="fade-up"> Our Features</h2>

            <div className="cards">
                {features.map((item,index)=>(
                    <div 
                        className="card" 
                        key={index}
                        data-aos="zoom-in"
                        data-aos-delay={index * 200}
                    >
                    <div className="icon">{item.icon}</div>
                        <h3>{item.title}</h3>
                        <p>{item.text}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}
export default Features;