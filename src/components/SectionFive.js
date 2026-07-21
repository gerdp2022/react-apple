import appleTvLogo from '../assets/images/icons/apple-tv-logo.png'
import banker from '../assets/images/home/banker.png'
import watchSeries5Logo from '../assets/images/icons/watch-series5-logo.png'

const SectionFive = () => {
  return (
    <section className="fifth-heghlight-wrapper">
      <div className="container-fluid">
        <div className="row">
          <div id="tv" className="left-side-wrapper col-sm-12 col-md-6 scroll-target">
            <div className="left-side-container">
              <div className="top-logo-wrapper">
                <div className="logo-wrapper">
                  <img src={appleTvLogo} alt="Apple TV logo" />
                </div>
              </div>

              <div className="tvshow-logo-wraper">
                <img src={banker} alt="The Banker" />
              </div>

              <div className="watch-more-wrapper">
                <a href="#">Watch now on the Apple TV App</a>
              </div>
            </div>
          </div>
          <div id="watch" className="right-side-wrapper col-sm-12 col-md-6 scroll-target">
            <div className="right-side-container">
              <div className="top-logo-wrapper">
                <div className="logo-wrapper">
                  <img src={watchSeries5Logo} alt="Apple Watch Series 5 logo" />
                </div>
              </div>
              <div className="description-wraper">
                With the Always-On Retina display.
                <br />
                You've never seen a watch like this.
              </div>
              <div className="links-wrapper">
                <ul>
                  <li><a href="">Learn more</a></li>
                  <li><a href="">Buy</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SectionFive
