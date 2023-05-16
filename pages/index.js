import About from "../src/components/About";
import Collection from "../src/components/Collection";
import Contact from "../src/components/Contact";
import FunFacts from "../src/components/FunFacts";
import HeroSlider from "../src/components/HeroSlider";
import AirdropList from "../src/components/AirdropList";
import RoadMapSlider from "../src/components/RoadMapStep";
import SectionDivider from "../src/components/SectionDivider";
import { ParticlesDotBg } from "../src/ParticlesBackground";

import Layout from "../src/layout/Layout";
import list from '../src/cats.json';
import mintlist from '../src/areamint.json';
import burn from '../catwallet.json';
import axios from 'axios';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';




const searchSpace=(holder)=>{
  let keyword = holder;
  this.setState({search:keyword})
}

let brnlst = "";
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
  n
  // console.log(nft.data.image.replace('https://nftstorage.link/ipfs/bafybeiaejqo32es3ssnoo4lbjio474ickv2z4yjaaokivw2iyf5doxluxa/',''));

  }

}
/*
const wallets = () => {
  const [wallet, setWallet] = useState([]);
  const [token, setToken] = useState([]);
  var bta =  burn.filter(burn => burn.ChangeType === 'inc');
  // console.log(bta)

  
  const url = "https://few-hidden-aura.solana-mainnet.discover.quiknode.pro/df1981120c63443a60e666489992f43a604cfa9c/"
  for (const b of bta){
    // console.log(b.Txhash)
    
  axios.post(url, {
        "jsonrpc": "2.0",
        "id": 1,
        "method": "getTransaction",
        "params": [
            b.Txhash,
            {
                "encoding": "jsonParsed",
                "maxSupportedTransactionVersion": 0
            }
        ]
    }).then(function (response) {
      console.log('Token - ' + response.data.result.meta.innerInstructions[0].instructions[0].parsed.info.mint + ' / Wallet - ' + response.data.result.meta.innerInstructions[0].instructions[1].parsed.info.source)
      // setToken('Token - ' + response.data.result.meta.innerInstructions[0].instructions[0].parsed.info.mint)
      // brnlst.push(<p> Token - {response.data.result.meta.innerInstructions[0].instructions[0].parsed.info.mint}</p>)
      // console.log()
      // setWallet('Wallet - ' + response.data.result.meta.innerInstructions[0].instructions[1].parsed.info.source)
      // brnlst.push(<p> Wallet - {response.data.result.meta.innerInstructions[0].instructions[1].parsed.info.mint}</p>)
    })
    
  }
  
  return (
    // <AirdropList wallet={wallet} token={token} />
    <section id="airdrop">
      <h1>The List</h1>
      
    {brnlst}
    </section>

  )

  // for (const m of rta) {  
  //   console.log(`${m}`)
  //    console.log(nft.data.image.replace('https://nftstorage.link/ipfs/bafybeiaejqo32es3ssnoo4lbjio474ickv2z4yjaaokivw2iyf5doxluxa/',''));

  // }

}


// const mintli = (mint) => {
//   // var rta =  list.filter(it => it.owner === hodler);
//   for (const m of mintlist) {  
//   axios.get('https://api.matrica.io/v1/nft/' + m + '/?apiKey=UzRTDzVkhGYd1Hwv_4IUy')
// .then(function (response) {
//   const nft = response
  
//   console.log(nft.data.image.replace('https://bafybeiaejqo32es3ssnoo4lbjio474ickv2z4yjaaokivw2iyf5doxluxa.ipfs.dweb.link/',''));
// })
// .catch(function (error) {
//   // handle error
//   console.log(error);
// })
// .finally(function () {
//   // console.log("-------------------------------");
//   // always executed
// });
//   // console.log(`Mint: ${m.mint}`)
// // console.log(rta[0].mint);
// // console.log(hodler);

//   }
// }

*/

const Index = () => {
  return (
    <Layout pageTitle={"Home"}>
      {/* Home Section */}
      
      {/* {mechnft("8q2PtJaLVHB5mpn6MQW4RydTjKU4DwffGVktCQz829NC")} */}
      {/* {wallets()} */}
      {/* {mintli()} */}
      <HeroSlider />
      {/* !Home Section */}
      {/* Fun Facts */}
      {/* <FunFacts /> */}
      {/* !Fun Facts */}
      {/* About Section */}
      <About />
    <Image src="/img/MechVerse.jpg" className="mb-5" width={2338} height="1506" objectFit='contain' alt="Mech Verse" />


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
      <RoadMapSlider />
      {/* !Section RoadMap */}
      {/* Section Divider */}
      {/* <SectionDivider /> */}
      {/* !Section Divider */}
      {/* Section News */}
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
