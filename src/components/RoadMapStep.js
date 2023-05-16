import { Swiper, SwiperSlide } from "swiper/react";
import { roadMapProps } from "../sliderProps";

const RoadMapSlider = () => {
  return (
    <section id="roadmap" className="mt-5">
      <div className="container">
        <h3
          className="fn__maintitle big"
          data-text="RoadMap"
          data-align="center"
        >
          RoadMap
        </h3>
        <div className="fn_cs_roadmap">
          <div className="step_holder">
            <div className="step_in" />
          </div>
          <div className="slider_holder">
            <Swiper {...roadMapProps} className="swiper-container">
              <div className="swiper-wrapper">
                <SwiperSlide className="swiper-slide">
                  <div className="item">
                    <span className="icon" />
                    <span className="phase">Phase 01</span>
                    <div className="item_in">
                      <p className="date">May 2023</p>
                      <h3 className="title">Derug</h3>
                      <p className="desc">
                        Catlantis will be derugged and renamed to MechCats. Existing holders will be airdropped their NFTs back with an exciting art upgrade!
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide className="swiper-slide">
                  <div className="item">
                    <span className="icon" />
                    <span className="phase">Phase 02</span>
                    <div className="item_in">
                      <p className="date">June 2023</p>
                      <h3 className="title">Mint & Marketplace Launch</h3>
                      <p className="desc">
                        Unclaimed NFTs with new ones will be launched as a new Mint! A new Marketplace will be launched to support cNFTs and also to tackle rug listings and launch. Simplified NFT Creation tools will be built to provide solution for existing NFT creation complexities.
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide className="swiper-slide">
                  <div className="item">
                    <span className="icon" />
                    <span className="phase">Phase 03</span>
                    <div className="item_in">
                      <p className="date">July -  October 2023</p>
                      <h3 className="title">Game Launch</h3>
                      <p className="desc">
                        Either Sol Wars or the Card Battle Game will be built and launched in this year itself. Both of the games mentioned in <a href="/whitepaper">Whitepaper</a> are interestingly exciting!
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide className="swiper-slide">
                  <div className="item">
                    <span className="icon" />
                    <span className="phase">Phase 05</span>
                    <div className="item_in">
                      <p className="date">Early 2024</p>
                      <h3 className="title">Keep Building!</h3>
                      <p className="desc">
                        New Utilities plus the other game and future plans will be built and finalized. You thought we will stop at Games? No! We have just started. Its a loooong road ahead!
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide className="swiper-slide">
                  <div className="item">
                    <span className="icon" />
                    <span className="phase">Phase 06</span>
                    <div className="item_in">
                      <p className="date">Mid 2024</p>
                      <h3 className="title">Partnerships</h3>
                      <p className="desc">
                        2 is better than 1, 3 are wonderful than 2. United we Stand. Strategic partnerships will be made to improve the ecosystem! Will not spill more beans ;)
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
                
              </div>
            </Swiper>
          </div>
        </div>
      </div>

    </section>
  );
};
export default RoadMapSlider;
