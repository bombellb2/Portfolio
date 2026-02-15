import './App.css'
import Header from "./components/Header.jsx";
import About from "./components/About.jsx";
import ProjectList from "./components/ProjectList.jsx";

function App() {
    //const proffesion = "Full stack developer";
    const name = "Bartlomiej Ozga";
    //const proffesion = "Full stack developer";

    return (

        <div className="App">
            {/*Header section*/}
            <Header/>
            {/*About section*/}
            <About/>
            {/*Project section*/}
            <ProjectList/>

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

