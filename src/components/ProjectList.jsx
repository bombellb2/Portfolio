function ProjectList() {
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
        <section id="projects" className='projects-section'>
            <h2>Projects</h2>
            <div className='projects-list'>
                {projects.map((project, index) => (

                    <div key={index} className='project-item'>
                        <h3>{project.title}</h3>
                        <h3>{project.description}</h3>
                        <a href={project.link} target='_blank' rel='noopener noreferer'>View Project</a>
                    </div>
                ))}
            </div>
        </section>
    );

}

export default ProjectList;