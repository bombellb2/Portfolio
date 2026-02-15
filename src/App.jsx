import './App.css'
import Header from "./components/Header.jsx";
import About from "./components/About.jsx";
import ProjectList from "./components/ProjectList.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

function App() {
    //const name = "Bartlomiej Ozga";
    return (
        <div className="App">
            <Header/>
            <About  name = "Bartlomiej Ozga"/>
            <ProjectList/>
            <Contact/>
            <Footer/>
        </div>
    )
}

export default App

