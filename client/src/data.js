export const profile = {
  name: 'Bishesta Siwakoti',
  photo: '/images/profile.jpg',            // put your photo in client/public/images/
  intro: 'Web developer and 3rd-year BSc (Hons) Computing student at Islington College, Kamalpokhari.',
  about: [
    "I’m Bishesta Siwakoti, a third-year BSc (Hons) Computing student at Islington College, Kamalpokhari, affiliated with London Metropolitan University. I’m passionate about building responsive, user-friendly web applications that look good and work well, and I enjoy turning an idea into something people can actually use.",
    "My journey started with HTML, CSS and JavaScript, where I built projects like Sugandha, a tea and coffee website, and a watch showcase website. From there I widened my toolkit with C#, Java and Python, and learned SQL and Oracle for databases. Through coursework I applied object-oriented programming, SDLC principles and system design to build practical software, including inventory, gym and restaurant management systems.",
    "Today I’m focused on the MERN stack, MongoDB, Express.js, React and Node.js, and on building complete full-stack applications, including this portfolio. My three-month internship at Amnil Technologies, from July to October, as a Node.js backend intern gave me hands-on experience with APIs, including a shopping app API, and with how the backend of a complete system is handled.",
    "Beyond code, my time in clubs and Model United Nations (MUN) has strengthened my communication, teamwork and problem-solving skills. I have also completed AWS Academy courses in Cloud Foundations, Data Engineering, Machine Learning Foundations and ML for NLP, plus a Python programming certificate. When I’m not coding, I enjoy reading, listening to podcasts and traveling, and I’m always eager to learn what comes next.",
  ],
  phone: '+977-9818766054',
  email: 'bishestasiwakoti392@gmail.com',
  github: 'https://github.com/bishestasiwakoti27',
  linkedin: 'https://www.linkedin.com/in/bishesta-siwakoti-4612b4325/',
};

export const skills = [
  { group: "Build", cards: [
    { title: "Programming languages", items: ["HTML", "CSS", "JavaScript", "C#", "Python", "Java"] },
    { title: "MERN stack", items: ["MongoDB", "Express.js", "React", "Node.js"], feature: true },
    { title: "Databases", items: ["SQL", "Oracle", "MongoDB", "Relational database fundamentals"] },
  ] },
  { group: "Engineering practice", cards: [
    { title: "Software engineering", items: ["OOP", "SDLC", "System design", "Debugging", "Efficient queries", "UML", "DFD"] },
    { title: "Tools & software", items: ["VS Code", "Git", "MS Office", "Bootstrap (basic)"] },
    { title: "Operating systems", items: ["Windows", "macOS"] },
  ] },
  { group: "Foundations", cards: [
    { title: "Cloud (AWS Academy)", items: ["Cloud Foundations", "Data Engineering", "Machine Learning Foundations", "ML for NLP"] },
    { title: "Networking", items: ["Networking concepts", "Client-server fundamentals", "Web server basics", "NOS concepts"] },
    { title: "Security", items: ["Password policies", "Access control", "Safe browsing practices"] },
  ] },
  { group: "Beyond code", cards: [
    { title: "Soft skills", items: ["Communication", "Time management", "Teamwork", "Problem solving", "Adaptability"] },
    { title: "Certificates", items: ["AWS Academy courses", "Python (Programming Language)"] },
  ] },
];

export const experience = [
  {
    role: "Backend Intern (Node.js)", company: "Amnil Technologies", period: "July – October",
    text: "Completed an internship at Amnil Technologies as a Node.js backend intern, working inside a professional software team and gaining real, hands-on industry experience.",
    points: [
      "Worked as a Node.js backend intern, from July to October",
      "Gained experience working with APIs and other backend concepts",
      "Worked on the API for a shopping app",
      "Learned how the backend of a complete system is handled",
      "Gained professional, hands-on experience in a real software team",
    ],
    tags: ["Node.js", "APIs", "Backend", "Shopping app API"],
  },
];

export const education = [
  { title: 'BSc (Hons) Computing', place: 'Islington College, Kamalpokhari', period: '2024 – present' },
  { title: 'High school, Science major', place: "St. Mary's School, Jawalakhel", period: 'Grades 11 and 12 · 2022 – 2024' },
  { title: 'Schooling, Grade 1 to 10', place: "St. Mary's School, Jawalakhel", period: '2012 – 2022' },
];
