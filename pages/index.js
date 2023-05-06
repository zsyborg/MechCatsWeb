import About from "../src/components/About";
import Collection from "../src/components/Collection";
import Contact from "../src/components/Contact";
import FunFacts from "../src/components/FunFacts";
import HeroSlider from "../src/components/HeroSlider";
import News from "../src/components/News";
import RoadMapSlider from "../src/components/RoadMapStep";
import SectionDivider from "../src/components/SectionDivider";
import Layout from "../src/layout/Layout";
import list from '../src/cats.json';
import mintlist from '../src/areamint.json';
import burn from '../catwallet.json';

import axios from 'axios';


const searchSpace=(holder)=>{
  let keyword = holder;
  this.setState({search:keyword})
}


const nft = (hodler) => {
  var rta =  list.filter(it => it.owner === hodler);
  for (const m of rta) {  
    console.log(`${m.mint}`)
  /*axios.get('https://api.matrica.io/v1/nft/' + m.mint + '/?apiKey=UzRTDzVkhGYd1Hwv_4IUy')
.then(function (response) {
  const nft = response
  
  console.log(nft.data.image.replace('https://nftstorage.link/ipfs/bafybeiaejqo32es3ssnoo4lbjio474ickv2z4yjaaokivw2iyf5doxluxa/',''));
})
.catch(function (error) {
  // handle error
  console.log(error);
})
.finally(function () {
  // console.log("-------------------------------");
  // always executed
});*/
// console.log(rta[0].mint);
// console.log(hodler);

  }
}

const mechnft = (hodler) => {
  var rta =  list.filter(it => it.owner === hodler);
  const url = "https://api.helius.xyz/v0/token-metadata?api-key=4adfbec4-c143-499a-99b6-55d3638d20a4"

  for (const m of rta) {  
    console.log(`${m.mint}`)
    // const nftAddresses = [
    //   m.mint
    // ] // Monkes
    // const getMetadata = async () => {
    //     const { data } = await axios.post(url, {
    //         mintAccounts: nftAddresses,
    //         includeOffChain: false,
    //         disableCache: false,
    //     });
    //     console.log("metadata: ", data);
    // };
    // getMetadata();
  
  // console.log(nft.data.image.replace('https://nftstorage.link/ipfs/bafybeiaejqo32es3ssnoo4lbjio474ickv2z4yjaaokivw2iyf5doxluxa/',''));

  }

}

const wallets = (hodler) => {
  var rta =  list.filter(it => it.owner === hodler);
  const url = "https://few-hidden-aura.solana-mainnet.discover.quiknode.pro/df1981120c63443a60e666489992f43a604cfa9c/"

  for (const m of rta) {  
    console.log(`${m}`)
    // const nftAddresses = [
    //   m.mint
    // ] // Monkes
    // const getMetadata = async () => {
    //     const { data } = await axios.post(url, {
    //         mintAccounts: nftAddresses,
    //         includeOffChain: false,
    //         disableCache: false,
    //     });
    //     console.log("metadata: ", data);
    // };
    // getMetadata();
  
  // console.log(nft.data.image.replace('https://nftstorage.link/ipfs/bafybeiaejqo32es3ssnoo4lbjio474ickv2z4yjaaokivw2iyf5doxluxa/',''));

  }

}
const mintli = (mint) => {
  // var rta =  list.filter(it => it.owner === hodler);
  for (const m of mintlist) {  
  axios.get('https://api.matrica.io/v1/nft/' + m + '/?apiKey=UzRTDzVkhGYd1Hwv_4IUy')
.then(function (response) {
  const nft = response
  
  console.log(nft.data.image.replace('https://bafybeiaejqo32es3ssnoo4lbjio474ickv2z4yjaaokivw2iyf5doxluxa.ipfs.dweb.link/',''));
})
.catch(function (error) {
  // handle error
  console.log(error);
})
.finally(function () {
  // console.log("-------------------------------");
  // always executed
});
  // console.log(`Mint: ${m.mint}`)
// console.log(rta[0].mint);
// console.log(hodler);

  }
}



const Index = () => {
  return (
    <Layout pageTitle={"Home"}>
      {/* Home Section */}
      {/* {mechnft("8q2PtJaLVHB5mpn6MQW4RydTjKU4DwffGVktCQz829NC")} */}
      {wallets()}
      {/* {mintli()} */}
      <HeroSlider />
      {/* !Home Section */}
      {/* Fun Facts */}
      {/* <FunFacts /> */}
      {/* !Fun Facts */}
      {/* About Section */}
      <About />
      {/* !About Section */}
      {/* Section Divider */}
      {/* <SectionDivider /> */}
      {/* !Section Divider */}
      {/* Collection Section */}
      {/* <Collection /> */}
      {/* !Collection Section */}
      {/* Section Divider */}
      {/* <SectionDivider /> */}
      {/* !Section Divider */}
      {/* Section RoadMap */}
      {/* <RoadMapSlider /> */}
      {/* !Section RoadMap */}
      {/* Section Divider */}
      {/* <SectionDivider /> */}
      {/* !Section Divider */}
      {/* Section News */}
      {/* <News /> */}
      {/* !Section News */}
      {/* Section Divider */}
      {/* <SectionDivider /> */}
      {/* !Section Divider */}
      {/* Section */}
      {/* <Contact /> */}
    </Layout>
  );
};
export default Index;
