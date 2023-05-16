import Link from "next/link";
import { Fragment, useState } from "react";
import { connect } from "react-redux";
import { navigationToggle } from "../redux/actions/siteSettings";
const Navigation = ({ navigation, navigationToggle }) => {
  const [subMenu, setSubMenu] = useState(null);
  return (
    <Fragment>
      <div
        onClick={() => navigationToggle(false)}
        className={`metaportal_fn_leftnav_closer ${navigation ? "active" : ""}`}
      />
      <div className={`metaportal_fn_leftnav ${navigation ? "active" : ""}`}>
        <a
          href="#"
          className="fn__closer"
          onClick={() => navigationToggle(false)}
        >
          <span />
        </a>
        <div className="navbox">
          <div className="list_holder">
            <ul className="metaportal_fn_items">
              <li>
                <div className="">
                  <a
                    href="https://opensea.io/"
                    target="_blank"
                    rel="noreferrer"
                  />
                    <img src="/img/logo.png" alt="" />
                  {/* <span className="icon">
                  </span>
                  <span className="text">Opensea</span> */}
                </div>
              </li>
              <li>
                <div className="item">
                  <a
                    href="https://discord.gg/mechcats"
                    target="_blank"
                    rel="noreferrer"
                  />
                  {/* <span className="icon">
                    <img src="/img/market/discord.png" alt="Discord Logo" />
                  </span> */}
                  <span className="text">Market Place</span>
                </div>
              </li>
            </ul>
          </div>
          <div className="nav_holder">
            {/* For JS */}
            <span className="icon">
              <img src="/svg/down.svg" alt="" className="fn__svg" />
            </span>
            {/* For JS */}
            <ul
              style={{
                transform: `translateX(${subMenu !== null ? "-100" : "0"}%)`,
              }}
            >
              {/* <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setSubMenu("home");
                  }}
                  className={`${subMenu == "home" ? "active" : ""}`}
                >
                  <span className="creative_link">
                    Home
                    <img src="/svg/down.svg" alt="" className="fn__svg" />
                  </span>
                </a>
               
              </li> */}
              {/* <li>
                <Link href="#nft/1">
                  <a onClick={() => navigationToggle(false)}>
                    <span className="creative_link">Mint Page</span>
                  </a>
                </Link>
              </li>
              <li>
                <Link href="#collection">
                  <a onClick={() => navigationToggle(false)}>
                    <span className="creative_link">Collection</span>
                  </a>
                </Link>
              </li> */}
           
            </ul>
          </div>
          <div className="info_holder">
            <div className="copyright">
              <p>
                Powered by {""}
                <a
                  href=""
                  target="_blank"
                  rel="noreferrer"
                >
                  Mech Labs
                </a>
              </p>
            </div>
            <div className="social_icons">
              <ul>
                <li>
                  <a href="#">
                    <img
                      src="/svg/social/twitter-1.svg"
                      alt=""
                      className="fn__svg"
                    />
                  </a>
                </li>
                <li>
                  <a href="#">
                    <img
                      src="/svg/social/facebook-1.svg"
                      alt=""
                      className="fn__svg"
                    />
                  </a>
                </li>
                <li>
                  <a href="#">
                    <img
                      src="/svg/social/instagram-1.svg"
                      alt=""
                      className="fn__svg"
                    />
                  </a>
                </li>
                <li>
                  <a href="#">
                    <img
                      src="/svg/social/pinterest-1.svg"
                      alt=""
                      className="fn__svg"
                    />
                  </a>
                </li>
                <li>
                  <a href="#">
                    <img
                      src="/svg/social/behance-1.svg"
                      alt=""
                      className="fn__svg"
                    />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

const mapStateToProps = (state) => ({
  navigation: state.site.navigation,
});
export default connect(mapStateToProps, { navigationToggle })(Navigation);
