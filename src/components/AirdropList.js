import Link from "next/link";
const AirdropList = (wallet, token) => {
  return (
    <section id="airdrop">
      <h5>{wallet}</h5>
      <h5>{token}</h5>
    </section>
  );
};
export default AirdropList;
