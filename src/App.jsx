import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingShare from './components/FloatingShare'
import MobileBottomNav from './components/MobileBottomNav'
import SplashScreen from './components/SplashScreen'

function App() {
  return (
    <div className="min-w-0 w-full overflow-x-clip bg-white dark:bg-darkmode text-midnight_text dark:text-white transition-colors duration-300 font-sans">
      <SplashScreen />
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <FloatingShare />
      <MobileBottomNav />
    </div>
  )
}

export default App
