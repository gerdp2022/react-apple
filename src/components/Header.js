import logoSm from '../assets/images/icons/logo-sm.png'
import searchIconSm from '../assets/images/icons/search-icon-sm.png'
import cartSm from '../assets/images/icons/cart-sm.png'

const Header = () => {
  return (
    <>
      {/* Header navigation */}
      <div className="nav-wrapper fixed-top">
        <div className="container">
          <nav className="navbar navbar-toggleable-sm navbar-expand-md">
            <button
              className="navbar-toggler navbar-toggler-right"
              type="button"
              data-toggle="collapse"
              data-target=".navbar-collapse"
            >
              ☰
            </button>
            <a className="navbar-brand mx-auto" href="#">
              <img src={logoSm} alt="Apple logo" />
            </a>

            <div className="navbar-collapse collapse">
              <ul className="navbar-nav nav-justified w-100 nav-fill">
                <li className="nav-item">
                  <a className="nav-link js-scroll-trigger" href="#mac">Mac</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link js-scroll-trigger" href="#iphone">iphone</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link js-scroll-trigger" href="#ipad">ipad</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link js-scroll-trigger" href="#watch">watch</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link js-scroll-trigger" href="#tv">tv</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link js-scroll-trigger" href="#music">Music</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link js-scroll-trigger" href="#support">Support</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link js-scroll-trigger" href="/search/">
                    <img src={searchIconSm} alt="Search" />
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link js-scroll-trigger" href="/cart/">
                    <img src={cartSm} alt="Cart" />
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>
      </div>

      {/* Alert Section */}
      <section id="support" className="alert-section top-50 scroll-target">
        <div className="container">
          <div className="alert-title">We're open for you.</div>
          <div className="alert-text">
            Our retail stores are closed, but you can buy our products here online and get fast,
            free delivery. If you need help finding the right product or have a question on your
            order, chat online with a Specialist or call 1-800-MY-APPLE.
            <br />
            For service and support, visit{' '}
            <a href="https://support.apple.com/">support.apple.com</a>.
          </div>
        </div>
      </section>
    </>
  )
}

export default Header
