import React from "react";
import "./Skills.css";


import {
  FaJava,
  FaPython,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  
  FaGitAlt,
  FaGithub,
  FaFigma,
  FaBootstrap,
  FaCode,
} from "react-icons/fa";

import { SiFlutter } from "react-icons/si";

import {
SiCplusplus,
SiJavascript,
SiFirebase,
SiMysql,
SiTailwindcss,

} from "react-icons/si";

function Skills() {

const skills=[

{
title:"Programming",
items:[
{icon:<FaJava/>,name:"Java"},
{icon:<SiCplusplus/>,name:"C++"},
{icon:<FaPython/>,name:"Python"},
{icon:<SiJavascript/>,name:"JavaScript"},
]
},

{
title:"Frontend",
items:[
{icon:<FaReact/>,name:"React"},
{icon:<FaHtml5/>,name:"HTML5"},
{icon:<FaCss3Alt/>,name:"CSS3"},
{icon:<FaBootstrap/>,name:"Bootstrap"},
{icon:<SiTailwindcss/>,name:"Tailwind CSS"},
]
},

{
title:"Mobile Development",
items:[
{icon:<SiFlutter/>,name:"Flutter"},
]
},

{
title:"Database",
items:[
{icon:<SiFirebase/>,name:"Firebase"},
{icon:<SiMysql/>,name:"MySQL"},
]
},

{
title:"Tools",
items:[
{icon:<FaGitAlt/>,name:"Git"},
{icon:<FaGithub/>,name:"GitHub"},
{icon:<FaFigma/>,name:"Figma"},
{icon:<FaCode/>,name:"VS Code"},
]
}

]

return(

<section className="skills" id="skills">

<div className="skills-title">

<h4>My Expertise</h4>

<h2>Skills & Technologies</h2>

</div>

<div className="skills-container">

{

skills.map((category,index)=>(

<div className="skill-card" key={index}>

<h3>{category.title}</h3>

<div className="skill-grid">

{

category.items.map((skill,i)=>(

<div className="skill-item" key={i}>

<div className="icon">

{skill.icon}

</div>

<p>{skill.name}</p>

</div>

))

}

</div>

</div>

))

}

</div>

</section>

)

}

export default Skills;