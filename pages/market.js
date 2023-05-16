import Link from "next/link";
import Layout from "../src/layout/Layout";
import PageBanner from "../src/layout/PageBanner";
const Blog = () => {
  return (
    <Layout pageTitle={"Marketplace"}>
      <PageBanner pageName={"Marketplace"} />
      <div className="metaportal_fn_bloglist">
        <div className="container small text-center">
          <div className="bloglist pt-5">

        <div className="my-5 flex-column pt-5 justify-content-center">
            <h3 className="markettitle my-5 mt-4">We are building a marketplace to support Compressed NFTs</h3>
        </div>

            <ul className="fn-isotope">
              <li className="isotope-item">
                <div className="blog__item">
                  {/* <div className="counter">
            
                  </div> */}
             
                  <div className="image">
                    <Link href="/blog-single">
                      <a>
                        <img src="/img/clab.jpg" alt="Compressed NFTs" />
                      </a>
                    </Link>
                  </div>
                  
                  <div className="title">
                
                    <p>
            <strong>Future Of Solana State Compression:</strong> We are buuilding a new Marketplace as we speak that will support trading and minting Compressed NFTs. The Marketplace will encourage newer projects to harness the potential of comprssed NFTs.
            </p>
            <h5 className="text-center">Why create a new Marketplace?</h5>
            <p>
              We all know that Solana has suffered from a lot of rug launches. This marketplace will tackle the issue of rug project listings, so the Soalana exosystem is safe, healthy and trustworthy. Crucial steps will be taken into consideration in order to get a project listed on the marketplace.
              <br/><br/>Few key steps that will be taken to avoid rug listings:
              <ol>
                <li>Verification of Founders - Private Doxxing System including Founder(s) real identity </li>
                <li>A discussion on the future goals with the founders and team involved </li>
              </ol>
            </p>

                  </div>
                  {/* <div className="read_more">
                    <Link href="/blog-single">
                      <a>
                        <span>Read More</span>
                      </a>
                    </Link>
                  </div> */}
                </div>
              </li>
              <li className="isotope-item">
                <div className="blog__item">
                  {/* <div className="counter">
                    <span className="cc">
                      <span></span>
                    </span>
                  </div> */}
                 
                  <div className="title">
                  <h5 className="text-center my-5">What is Compressed NFT?</h5>
            
            <p>
             When it comes to building web3 experiences at scale, Solana has been the industry leader thanks to its unparalleled speed, minimal environmental impact, composability, and low gas fees. But now, it’s about to cost even less to build user-first web3 projects. Introducing state compression, a new way to store data directly on-chain that cuts down on cost by magnitudes of scale.
          </p>
          <p>
          Compressed NFTs are just like regular NFTs, only drastically cheaper — minting 100 million compressed NFTs costs about ◎50 to store on-chain, compared to ◎1.2mm for their uncompressed counterpart. <a href="https://solana.com/news/how-to-use-compressed-nfts-on-solana" className="text-white">
          Learn more about how compressed NFTs work here.
          </a>
          </p>
                  </div>
                  
                  <div className="image">
                    <Link href="/blog-single">
                      <a>
                      <img src="/img/clab.jpg" alt="Compressed NFTs" />
                      </a>
                    </Link>
                  </div>
                
                </div>
              </li>
              
            </ul>
          </div>
          
        </div>
      </div>
    </Layout>
  );
};
export default Blog;
