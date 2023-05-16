import Link from "next/link";
import Layout from "../src/layout/Layout";
import PageBanner from "../src/layout/PageBanner";
const Blog = () => {
  return (
    <Layout pageTitle={"Cafe 3.0"}>
      <div className="bgcafe">
      <PageBanner pageName={"Cafe 3.0"} />
      <div className="metaportal_fn_bloglist">
        <div className="container small">
          <div className="bloglist">
            <ul className="fn-isotope">
              <li className="isotope-item">
                <div className="blog__item">
                  {/* <div className="counter">
                    <span className="cc">
                      <span></span>
                    </span>
                  </div> */}
             
                  
                  <div className="title">
                
                  <p className="text-justify">We aim to create a movement behind the brand, create jobs for passionate and enthusiastic individuals in this space, who are dreaming to do what they love for living... that is our main vision. Our true reward will be based on this idea, coming from an environment where there is a lack of such a place, I understand the true need for one. This idea of this IRL store will truly be a dream vision I had for a long time now and now iam running with it. the support of the now and future members of the MechCats collection will be essential to execute this idea. </p>
<p>In summary, we aim to create a space where you can interact with like-minded individuals on all things crypto, discover new people and ideas, while enjoying a nice cup of coffee.
</p>
<p>We will utilize the revenue generated from our store to compensate our hardworking employees and the MechCat Team. In addition, our valuable MechCat holders will receive dividends from our IRL stores, commensurate with the number of MechaCats in their possession. To ensure fairness, we have designed a payout mechanism that rewards long-term holders with higher payouts. </p>
                  </div>
                  
              
                </div>
              </li>
              <li className="isotope-item">
                <div className="blog__item">
                  {/* <div className="counter">
                    <span className="cc">
                      <span></span>
                    </span>
                  </div> */}
                  <div className="image">
                        <img src="/img/cafe.png" alt="" />
                    
                  </div>
                 
                  <div className="title">
               
                  <p>
                    We also value and recognize loyalty, and as a token of appreciation, we will introduce a loyalty program that entitles our MechCat NFT holders with special benefits. So, if you had your MechCat NFT staked or in your wallet since its minting, you earned the right to be treated like a VIP. At our establishment, we never underestimate the importance of loyalty, and we aim to reward our supporters accordingly.</p>
                  </div>
                  
                
                </div>
              </li>
              
            </ul>
          </div>
          
        </div>
      </div>
      </div>  
    </Layout>
  );
};
export default Blog;
