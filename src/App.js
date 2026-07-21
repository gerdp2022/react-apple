// Global stylesheets from the HTML/CSS replica.
// Importing them here (in App.js) makes them available to every component.
import './assets/css/bootstrap.css'
import './assets/css/styles.css'

import Header from './components/Header'
import Main from './components/Main'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <Main />
      <Footer />
    </>
  )
}

export default App
