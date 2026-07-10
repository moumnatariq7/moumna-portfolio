import React from "react";
import "./Projects.css";
import { FaGithub } from "react-icons/fa";

function Projects() {

const projects = [

{
title:"FRAD",
status:"In Progress",
description:"Food Rescue and Donation mobile application developed using Flutter and Firebase. It connects restaurants, households and NGOs to reduce food waste and help people in need.",
tech:["Flutter","Firebase","Dart"],
github:"https://github.com/MoumnaTariq"
},

{
title:"Campus Connect",
status:"In Progress",
description:"A collaboration platform for university students featuring marketplace, lost & found system and event management.",
tech:["React","Firebase","CSS"],
github:"https://github.com/MoumnaTariq"
},

{
title:"Learnify",
status:"Completed",
description:"UI/UX design for an online learning platform with clean interfaces, wireframes and responsive layouts.",
tech:["Figma","UI/UX","Prototype"],
github:"https://github.com/MoumnaTariq"
},

{
title:"EduTrack",
status:"Completed",
description:"Student Management System developed for managing attendance, grades and academic records.",
tech:["React","MySQL","JavaScript"],
github:"https://github.com/MoumnaTariq"
},

{
title:"Personal Portfolio",
status:"Completed",
description:"Responsive personal portfolio website showcasing projects, education, experience and skills.",
tech:["React","CSS","JavaScript"],
github:"https://github.com/MoumnaTariq"
},

{
title:"Weather Forecast App",
status:"Completed",
description:"Weather application using REST API to display live weather forecasts with responsive design.",
tech:["React","API","CSS"],
github:"https://github.com/MoumnaTariq"
},

{
title:"E-Commerce Frontend",
status:"Completed",
description:"Responsive shopping website interface with modern UI components and product listings.",
tech:["React","Bootstrap","JavaScript"],
github:"https://github.com/MoumnaTariq"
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