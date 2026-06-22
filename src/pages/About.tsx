import AboutTimeLine from "../components/AboutTimeLine";
import Breadcrumb from "../components/Breadcrumb";
import Feature from "../components/Feature";
import Services from "../components/Services";
import Silder from "../components/Silder";


const About = () => {
  return (
    <>
          <Breadcrumb title="About Us" url="https://flowbite.s3.amazonaws.com/docs/jumbotron/conference.jpg" />
          <AboutTimeLine />
          <Feature />
            <Services />
            <Silder />
    </>
  );
};

export default About;