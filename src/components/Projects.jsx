import React from "react";
import "./Projects.css";
import { FaGithub } from "react-icons/fa";

function Projects() {

const projects = [

{
title:"FRAD",
status:"Completed",
description:"Food Rescue and Donation mobile application - A collaborative semester project developed with my team using Flutter and Firebase. This innovative application connects restaurants, households, and NGOs to reduce food waste and help people in need. Built as a full-featured mobile application.",
tech:["Flutter","Firebase","Dart"],
github:"https://github.com/MalaikaKhushal/FRAD-Food-rescue-and-donation-App"
},

{
title:"Campus Connect",
status:"Completed",
description:"A collaborative university semester project featuring a comprehensive platform for students with marketplace functionality, lost & found system, and event management. Designed to enhance campus community interaction and resource sharing.",
tech:["React","Firebase","CSS"],
github:"https://github.com/laibafaridoon/campus_connect"
},

{
title:"Learnify",
status:"Completed",
description:"UI/UX design and prototyping for an online learning platform featuring clean interfaces, detailed wireframes and fully responsive layouts for optimal learning experience.",
tech:["Figma","UI/UX","Prototype"],
github:"https://github.com/moumnatariq7/prototyping-on-learnify-website"
},

{
title:"Personal Portfolio",
status:"Completed",
description:"Responsive personal portfolio website built to showcase projects, education, experience and skills with modern design and smooth user experience.",
tech:["React","CSS","JavaScript"],
github:"https://github.com/moumnatariq7/moumna-portfolio"
},

{
title:"Weather Forecast App",
status:"Completed",
description:"Weather application using REST API to display live weather forecasts with detailed weather information and responsive design for all devices.",
tech:["React","API","CSS"],
github:"https://github.com/moumnatariq7"
},

{
title:"E-Commerce Frontend",
status:"Completed",
description:"Responsive shopping website interface with modern UI components, dynamic product listings, and smooth navigation for enhanced user experience.",
tech:["React","Bootstrap","JavaScript"],
github:"https://github.com/moumnatariq7/ecommerce-frontend-design"
}

];

return(

<section className="projects" id="projects">

<div className="section-title">

<h4>My Work</h4>

<h2>Projects</h2>

</div>

<div className="projects-grid">

{

projects.map((project,index)=>(

<div className="project-card" key={index}>

<div className="project-header">

<h3>{project.title}</h3>

<span>{project.status}</span>

</div>

<p>{project.description}</p>

<div className="tech-stack">

{

project.tech.map((tech,i)=>(

<span key={i}>{tech}</span>

))

}

</div>

<a
href={project.github}
target="_blank"
rel="noreferrer"
className="github-btn"
>

<FaGithub/>

GitHub

</a>

</div>

))

}

</div>

</section>

);

}

export default Projects;