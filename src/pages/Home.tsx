import Header from "../components/Header";
import HeroSection from "../components/HeroSelection";
import Footer from "../components/Footer";
import PageContainer from "../components/PageContainer";

export default function Home() {
  return (
    <>
      <Header
        title="Welcome to My Personal Website"
        subtitle="A place to show who I am, what I’m learning, and how to get in touch."
      />
      <PageContainer>   
        <HeroSection />
      </PageContainer>
      <Footer />
    </>
  );
}