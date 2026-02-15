function About(props) {
    const proffesion = "Full stack developer";
    //const name = "Bartlomiej Ozga";
    return (
        <section id='about' className='about-section'>
            <h2>About Me</h2>
            <p>Hello! I am {props.name}, a passionate {proffesion}. Love building web appication that solves real user
                problems. I have beautiful wife Zofia, and daughter Wiktoria:)</p>
        </section>
    );
}

export default About;