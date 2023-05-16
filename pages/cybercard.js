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
                
                    <p>
          We aim to create an NFT trading card game, An arena where players can compete with each other using NFTs they can mint. It will be a game of strategy and skill-based decisions, where players will have to use their cards in a way that either beats the opponent or protects themselves against the opponent.
</p>
<p>
Each player will have a deck of 40-60 cards consisting of monsters, spells, traps, and abilities. The game will be turn-based, and each turn, the players can perform specific actions using a combination of the cards they have in their deck.

The NFTs that the players will use in the game will be minted by them. The minting process will require the player to stake their MechCats NFTs to mine tokens and receive $GATO. The players will have the freedom to mint as many cards as they want based on the number of $GATOs they have in their wallet.

You will be able to earn $GATO while staking your MechCats NFTs or buying it on Dex exchanges such as radium, orca, etc... Depending on the rarity of your MechCat, you will receive different payouts.  The more rare... the more $GATO you earn.

</p>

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
