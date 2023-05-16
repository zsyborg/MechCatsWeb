import Link from "next/link";
import Layout from "../src/layout/Layout";
import PageBanner from "../src/layout/PageBanner";
const Blog = () => {
  return (
    <Layout pageTitle={"Cyber Card Battle"}>
      <PageBanner pageName={"Cyber Card Battle"} />
      <div className="metaportal_fn_bloglist">
        <div className="container small">
          <div className="bloglist">
            <ul className="fn-isotope">
              <li className="isotope-item">
                <div className="blog__item">
                  <div className="counter">
                    <span className="cc">
                      <span></span>
                    </span>
                  </div>
             
                  
                  <div className="title">
                
                  <p>We aim to create a movement behind the brand, create jobs for passionate and enthusiastic individuals in this space, who are dreaming to do what they love for living... that is our main vision. Our true reward will be based on this idea, coming from an environment where there is a lack of such a place, I understand the true need for one. This idea of this IRL store will truly be a dream vision I had for a long time now and now iam running with it. the support of the now and future members of the MechCats collection will be essential to execute this idea. </p>
<p>In summary, we aim to create a space where you can interact with like-minded individuals on all things crypto, discover new people and ideas, while enjoying a nice cup of coffee.
</p>
        <p>We will utilize the revenue generated from our store to compensate our hardworking employees and the MechCat Team. In addition, our valuable MechCat holders will receive dividends from our IRL stores, commensurate with the number of MechaCats in their possession. To ensure fairness, we have designed a payout mechanism that rewards long-term holders with higher payouts. We also value and recognize loyalty, and as a token of appreciation, we will introduce a loyalty program that entitles our MechCat NFT holders with special benefits. So, if you had your MechCat NFT staked or in your wallet since its minting, you earned the right to be treated like a VIP. At our establishment, we never underestimate the importance of loyalty, and we aim to reward our supporters accordingly.</p>
                  </div>
                  <div className="image">
                    <Link href="/blog-single">
                      <a>
                        <img src="/img/blog/1.jpg" alt="" />
                      </a>
                    </Link>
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
                  <div className="counter">
                    <span className="cc">
                      <span></span>
                    </span>
                  </div>
                  <div className="image">
                    <Link href="/blog-single">
                      <a>
                        <img src="/img/blog/2.jpg" alt="" />
                      </a>
                    </Link>
                  </div>
                 
                  <div className="title">
                  <p>
Players can buy, sell, or trade their cars on the marketplace. This will provide players with a safe environment to negotiate with others and get the cards that they need to improve their deck. Since there will be repetitive NFTs, players will be able to trade with others. Furthermore, having repetitive cards creates the opportunity for players to trade and get the cards they wish to have.

One of the unique features of our game, which will make it stand out from other traditional games, is that players will be able to fuse the game NFTs they own to create new and more powerful NFTs. This feature will incentivize players to collect certain abilities and fuse them to create better NFT cards for the game.
The fusion process will involve specific cards, together they will become more powerful and also rare.
</p>
<p>
Our NFT project offers a new way of playing games while also creating an opportunity for players to enter the NFT space. The game provides a virtual environment where players can play, trade, sell, and collect unique NFTs. It is our mission to bring a new realm of excitement and thrill to the online gaming world by offering an NFT trading card game that is worthy of being on top.
</p>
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
