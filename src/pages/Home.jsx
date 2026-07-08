import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import Doctors from "../components/Homedoctors/Doctors";
import Testimonials from "../components/Testimonials/Testimonials";
import Footer from "../components/Footer/Footer";

function Home() {
    return (
        <>
            <Navbar />
            <Hero />
            <About />
            <Doctors />
            <Testimonials />
            <Footer />
        </>
    );
}

export default Home;