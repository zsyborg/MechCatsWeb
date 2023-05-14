import { GET_DATA, GET_SINGLE_NFT } from "./type";

const fatahData = async (url) => {
  const res = await fetch(`${url}`);
  const data = await res.json();
  // console.log(data);
  return data;
};

export const getNfts = () => async (dispatch) => {
  dispatch({
    type: GET_DATA,
    payload: await fatahData("/static/rank.json"),
  });
};

export const getSingleNft = (edition) => async (dispatch) => {
  const data = await fatahData("/static/rank.json");

  dispatch({
    type: GET_SINGLE_NFT,
    payload: data.find((data) => data.edition === Number(edition)),
  });
};
