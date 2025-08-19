  // Skills Section Logo's
import htmlLogo from './assets/html.png';
import cssLogo from './assets/css.png';
import javascriptLogo from './assets/javascript.png';
import reactjsLogo from './assets/reactjs.png';
import tailwindcssLogo from './assets/tailwindcss.png';
import gsapLogo from './assets/gsap.png';
import cLogo from './assets/c.png';
import cppLogo from './assets/cpp.png';
import javaLogo from './assets/java.png';
import pythonLogo from './assets/python.png';
import gitLogo from './assets/git.png';
import githubLogo from './assets/github.png';
import vscodeLogo from './assets/vscode.png';
import netlifyLogo from './assets/netlify.png';






export const projects = [
    {
      id: 0,
      title: "Mojito drink company",
      description:
        "A refreshing Mojito-themed website built with modern frontend technologies, showcasing elegant UI, smooth animations, and an interactive drink presentation.",
     image: "logo.png",
        tags: ["HTML", "TAILWIND-CSS", "JavaScript", "React JS", "GSAP"],
      github: "https://github.com/amitranjanvth",
      webapp: "https://mojitoamiet.netlify.app/",
    },
    {
        id:1,
        title : " AI Image Enhancer",
        description:"A minimnal Image Enhancer website that improves your pictures Quality in a single click.",
        tags:["HTML","TAILWIND-CSS","JavaScript","React-Js","API"],
         github: "https://github.com/amitranjanvth",
        webapp: "https://imageenhanceramiet.netlify.app/",
    },
    
  ];  

export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'GSAP', logo: gsapLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
    
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Netlify', logo: netlifyLogo },
    ],
  },
];


  
  export const education = [
    {
      id: 0,
      img: "/public/bbit.jpg",
      school: "BUDGE BUDGE INSTITUTE OF TECHNOLOGY, BUDGE-BUDGE",
      date: "Aug-2023-Now..Continue..",
      desc: "I am pursuing my Bachelor's degree in Computer Science & Engineering (B.Tech) from BBIT College, BUDGE-BUDGE",
      degree: "Bachelor of Technology - B.tech (CSE)",
    },
    {
      id: 1,
      img: "/public/emmanuel.jpg",
      school: "Emmanuel Mission High School, Siwan (Bihar)",
      date: "Apr 2020 - March 2022",
      grade: "72.4%",
      desc: "I completed my class 12 education from Emmanuel Mission High School, Siwan under the CBSE board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
      degree: "CBSE(XII) - PCM with Computer Science",
    },
    {
      id: 2,
      img: "/public/emmanuel.jpg",
      school: "Emmanuel Mission High School, Siwan (Bihar)",
      date: "Apr 2019 - March 2020",
      grade: "87.5%",
      desc: "I completed my class 10 education from Emmanuel Mission High School, Siwan under the CBSE board, where I studied Science with Computer.",
      degree: "CBSE(X), Science with Computer Application",
    },
  ];
  