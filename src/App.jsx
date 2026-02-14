import './App.css'

function App() {
    const name = "Bartlomiej Ozga";
    const proffesion = "Full stack developer";
    const projects = [
        {
            title: "Project 1",
            description: "A Web application build using react and Node.js",
            link: "#"
        },
        {
            title: "Project 2",
            description: "An e commerce platform build by using Django and React",
            link: "#"
        },
        {
            title: "Project 3",
            description: "A mobile app build using React Native and Firebase",
            link: "#"
        },
        {
            title: "Project 4",
            description: "A mobile app build using React Native and Firebase 4",
            link: "#"
        },
        {
            title: "Project 5",
            description: "A mobile app build using React Native and Firebase 5",
            link: "#"
        },
        {
            title: "Project 5",
            description: "A mobile app build using React Native and Firebase 5",
            link: "#"
        },
        {
            title: "Project 5",
            description: "A mobile app build using React Native and Firebase 5",
            link: "#"
        },
        {
            title: "Project 5",
            description: "A mobile app build using React Native and Firebase 5",
            link: "#"
        },
        {
            title: "Project 5",
            description: "A mobile app build using React Native and Firebase 5",
            link: "#"
        },
        {
            title: "Project 5",
            description: "A mobile app build using React Native and Firebase 5",
            link: "#"
        },
        {
            title: "Project 5",
            description: "A mobile app build using React Native and Firebase 5",
            link: "#"
        },
        {
            title: "Project 6",
            description: "A mobile app build using React Native and Firebase 6",
            link: "#"
        }
    ]

    return (

        <div className="App">
            {/*Header section*/}
            <header className="header">
                <h1>{name}</h1>
                <p>{proffesion}</p>
                <nav>
                    <a href='#about'>About</a>
                    <a href='#projects'>Projects</a>
                    <a href='#contact'>Contact</a>
                </nav>
            </header>
            {/*About section*/}
            <section id='about' className='about-section'>
                <h2>About Me</h2>
                <p>Hello! I am {name}, a passionate {proffesion}. Love building web appication that solves real user
                    problems. I have beautiful wife Zofia, and daughter Wiktoria:)</p>
            </section>
            {/*Project section*/}
            <section id="projects" className='projects-section'>
                <h2>Projects</h2>
                <div className='projects-list'>
                    {projects.map((project, index) => (

                        <div key={index} className='project-item'>
                            <h3>{project.title}</h3>
                            <h3>{project.description}</h3>
                            <a href={project.link} target='_blank' rel = 'noopener noreferer'>View Project</a>
                        </div>
                    ))}
                </div>
            </section>

            {/*Contact section*/}
            <section id='contact' className='contact-section'>
                <h2>Contact Me</h2>
                <p>Email: <a href='mailto:bombellb2@gmil.com'>bombellb2@gmail.com</a></p>
            </section>

            {/*Footer section*/}

            <footer className='footer'>
                <p>&copy; 2024 {name}. All rights reserved.</p>
            </footer>
        </div>
    )
}

export default App

