/**
 * Downloads CV as HTML file
 */
export const downloadHTMLCV = () => {
  const cvData = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Abdul Raheem - Resume</title>
<style>
  :root{
    --accent:#2b4fce;
    --text:#1a1a1a;
    --muted:#4a4a4a;
    --rule:#1a1a1a;
  }
  *{box-sizing:border-box;}
  body{
    font-family:"Source Sans Pro","Segoe UI",Arial,sans-serif;
    color:var(--text);
    max-width:850px;
    margin:0 auto;
    padding:40px 48px;
    line-height:1.45;
    font-size:15px;
  }
  .header-row{
    display:flex;
    justify-content:space-between;
    align-items:flex-start;
    flex-wrap:wrap;
    margin-bottom:6px;
  }
  .name{
    font-size:2.1em;
    font-weight:700;
    margin:0;
  }
  .header-right{
    text-align:right;
    font-size:0.95em;
  }
  .contact-line{
    font-size:0.95em;
    margin-top:2px;
  }
  .contact-line a, .header-right a{
    color:var(--accent);
    text-decoration:underline;
  }
  .full-row{
    display:flex;
    justify-content:space-between;
    flex-wrap:wrap;
    margin-bottom:18px;
    gap:20px;
  }
  section{
    margin-bottom:16px;
  }
  h2{
    font-variant:small-caps;
    font-size:1.25em;
    letter-spacing:0.5px;
    color:var(--accent);
    margin:0 0 4px 0;
    padding-bottom:2px;
    border-bottom:1.4px solid var(--rule);
  }
  .summary{
    font-size:0.97em;
    color:var(--text);
  }
  ul.skills{
    list-style:none;
    margin:6px 0 0 0;
    padding:0;
  }
  ul.skills li{
    display:flex;
    margin-bottom:3px;
    font-size:0.97em;
  }
  ul.skills li .label{
    font-weight:700;
    width:150px;
    flex-shrink:0;
  }
  ul.skills li .colon{
    width:14px;
    flex-shrink:0;
  }
  .edu-entry, .cert-entry{
    display:flex;
    justify-content:space-between;
    margin-bottom:2px;
    font-size:0.97em;
  }
  .edu-entry .school{ font-weight:700; }
  .edu-entry .details{ text-align:right; }
  .edu-sub{
    display:flex;
    justify-content:space-between;
    font-style:italic;
    font-size:0.95em;
    color:var(--muted);
    margin-bottom:14px;
  }
  .project{
    margin-bottom:12px;
  }
  .project-header{
    display:flex;
    justify-content:space-between;
    align-items:baseline;
    font-size:0.97em;
    flex-wrap:wrap;
  }
  .project-header .title a{
    font-weight:700;
    color:var(--text);
    text-decoration:underline;
  }
  .project-header .stack{
    font-style:italic;
    color:var(--muted);
  }
  .project-header .source a{
    color:var(--accent);
    text-decoration:underline;
    font-size:0.95em;
  }
  ul.bullets{
    margin:4px 0 0 0;
    padding-left:20px;
  }
  ul.bullets li{
    margin-bottom:3px;
    font-size:0.95em;
  }
  .cert-list{
    list-style:disc;
    margin:4px 0 0 0;
    padding-left:20px;
    font-size:0.97em;
  }
  strong{ font-weight:700; }

  @media print{
    body{ padding:20px 30px; }
  }
</style>
</head>
<body>

  <!-- CONTACT DETAILS -->
  <div class="full-row">
    <div>
      <p class="name">Abdul Raheem</p>
      <p class="contact-line">
        <a href="https://abdul-raheem-portfoliio.netlify.app/" target="_blank">Abdul-Raheem.com</a> |
        <a href="https://www.linkedin.com/in/abdul-raheem-frontend" target="_blank">LinkedIn</a> |
        <a href="https://github.com/Abdul-Raheem-codes" target="_blank">GitHub</a>
      </p>
    </div>
    <div class="header-right">
      <p>Location: Bahawalpur, Pakistan</p>
      <p class="contact-line">
        Email: <a href="mailto:abdulraheem.codes@gmail.com">abdulraheem.codes@gmail.com</a><br>
        Mobile: +92 3291466381
      </p>
    </div>
  </div>

  <!-- SUMMARY -->
  <section>
    <h2>Frontend Developer</h2>
    <p class="summary">
      Frontend Developer with hands-on experience building responsive and modern web applications using
      <strong>HTML, CSS, JavaScript, React.js, Tailwind CSS, and Firebase</strong>. Developed academic, personal,
      and client projects including a production website for a US-based medical billing company and a full-stack
      fund management system. Familiar with <strong>REST APIs, responsive design, Git/GitHub, and modern frontend
      development practices</strong>. Passionate about writing clean, maintainable code and continuously improving
      my skills.
    </p>
  </section>

  <!-- SKILLS -->
  <section>
    <h2>Technical Skills</h2>
    <ul class="skills">
      <li><span class="label">Languages</span><span class="colon">:</span><span>HTML, CSS, Javascript</span></li>
      <li><span class="label">Frameworks</span><span class="colon">:</span><span>React.js</span></li>
      <li><span class="label">Libraries</span><span class="colon">:</span><span>Redux, React Router</span></li>
      <li><span class="label">Databases</span><span class="colon">:</span><span>Supabase, MySQL, Firebase</span></li>
      <li><span class="label">Dev Tools</span><span class="colon">:</span><span>Visual Studio Code, Git, GitLab</span></li>
    </ul>
  </section>

  <!-- EDUCATION -->
  <section>
    <h2>Education</h2>
    <div class="edu-entry">
      <span class="school">The Islamia University Of Bahawalpur</span>
      <span class="details">Bahawalpur, Punjab, Pakistan</span>
    </div>
    <div class="edu-sub">
      <span>BS Software Engineering</span>
      <span>2023 -- 2027</span>
    </div>
  </section>

  <!-- PROJECTS -->
  <section>
    <h2>Projects</h2>

    <div class="project">
      <div class="project-header">
        <span class="title"><a href="https://medtrackservices.com/" target="_blank">MTS LLC -- Medical Billing Website</a></span>
        <span class="stack">Next.js, React.js, SEO, Tailwind CSS</span>
        <span class="source">Private Client Project</span>
      </div>
      <ul class="bullets">
        <li>Developed a production-ready website for a US-based Medical Billing &amp; Revenue Cycle Management (RCM) company using <strong>Next.js</strong> and modern frontend practices.</li>
        <li>Built responsive service pages, specialty listings, contact forms, and blog pages while optimizing the website for <strong>SEO</strong>, accessibility, and performance.</li>
        <li>Utilized <strong>AI-assisted development and prompt engineering</strong> to accelerate UI implementation, content structuring, debugging, and frontend optimization while ensuring manual testing and code refinement.</li>
        <li>Deployed the project to production with a focus on clean UI, responsive design, and an enhanced user experience across desktop and mobile devices.</li>
      </ul>
    </div>

    <div class="project">
      <div class="project-header">
        <span class="title"><a href="https://apna-paisa-apni-marzi.netlify.app" target="_blank">Fund Record Management System</a></span>
        <span class="stack">React.js, Firebase, Firestore</span>
        <span class="source"><a href="https://github.com/Abdul-Raheem-codes/fund-record-management-system" target="_blank">Source Code</a></span>
      </div>
      <ul class="bullets">
        <li>Developed a full-stack fund management system using <strong>React.js</strong> and <strong>Firebase</strong> with separate Admin and Member portals.</li>
        <li>Implemented fund tracking, monthly contributions, loan management, member records, and secure authentication using <strong>Firebase Authentication</strong>.</li>
        <li>Integrated <strong>Cloud Firestore</strong> for real-time data synchronization and efficient record management across the application.</li>
        <li>Generated PDF reports and built a responsive, user-friendly interface optimized for desktop and mobile devices.</li>
      </ul>
    </div>

    <div class="project">
      <div class="project-header">
        <span class="title"><a href="https://maison-lumiere-store.netlify.app/" target="_blank">Luxury E-Commerce Store</a></span>
        <span class="stack">React.js, JavaScript, Local Storage</span>
        <span class="source"><a href="https://github.com/Abdul-Raheem-codes/luxe-perfume-store" target="_blank">Source Code</a></span>
      </div>
      <ul class="bullets">
        <li>Built a fully responsive perfume e-commerce website with product filtering, search, cart, wishlist, and secure user authentication.</li>
        <li>Implemented signup/login, checkout, payment flow UI, and persistent cart management using <strong>Local Storage</strong>.</li>
      </ul>
    </div>

    <div class="project">
      <div class="project-header">
        <span class="title"><a href="https://news-aggregater.netlify.app/login" target="_blank">News Aggregator</a></span>
        <span class="stack">React.js, Redux Toolkit, Axios</span>
        <span class="source"><a href="https://github.com/Abdul-Raheem-codes/News-App" target="_blank">Source Code</a></span>
      </div>
      <ul class="bullets">
        <li>Developed a responsive news application with <strong>React.js</strong>, integrating real-time news through REST APIs using <strong>Axios</strong>.</li>
        <li>Implemented state management with <strong>Redux Toolkit</strong>, search functionality, and protected routes for an enhanced user experience.</li>
      </ul>
    </div>

    <div class="project">
      <div class="project-header">
        <span class="title"><a href="https://escrow-market-react.netlify.app/" target="_blank">React E-Commerce App</a></span>
        <span class="stack">React.js, REST API, JavaScript</span>
        <span class="source"><a href="https://github.com/Abdul-Raheem-codes/React-JS-Projects/tree/main/ecommerce-project/ecommerce" target="_blank">Source Code</a></span>
      </div>
      <ul class="bullets">
        <li>Developed a responsive e-commerce application using <strong>React.js</strong> with live product data fetched from REST APIs.</li>
        <li>Implemented product search, user authentication, shopping cart, and responsive UI for a seamless shopping experience.</li>
      </ul>
    </div>

    <div class="project">
      <div class="project-header">
        <span class="title"><a href="https://react-routing-proj.netlify.app/" target="_blank">React Routing App</a></span>
        <span class="stack">React.js, React Router, REST API</span>
        <span class="source"><a href="https://github.com/Abdul-Raheem-codes/React-JS-Projects/tree/main/react-router" target="_blank">Source Code</a></span>
      </div>
      <ul class="bullets">
        <li>Built a multi-page React application using <strong>React Router</strong> with dynamic data fetched from a dummy REST API.</li>
        <li>Implemented page navigation, search functionality, and responsive UI for an improved user experience.</li>
      </ul>
    </div>
  </section>

  <!-- CERTIFICATIONS -->
  <section>
    <h2>Certifications</h2>
    <ul class="cert-list">
      <li>Frontend Development Internship Certificate -- Code Alpha</li>
    </ul>
  </section>

</body>
</html>
  `;

  const blob = new Blob([cvData], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Abdul_Raheem_CV.html";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
