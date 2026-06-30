// import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
const Github = () => {
  const data = useLoaderData();
  // const [data, setData] = useState({});
  // useEffect(() => {
  //   fetch("https://api.github.com/users/mohit7424")
  //     .then((response) => response.json())
  //     .then((data) => {
  //       console.log(data);
  //       setData(data);
  //     })
  //     .catch((error) => console.log(error));
  // }, []);

  return (
    <div className="text-center m-4 bg-gray-600 text-white p-4 text-3xl">
      Github Followers: {data.followers}
      <img className="text-center " src ={data.avatar_url} alt="git picture "></img>
    </div>
  );
};

export default Github;
export const githubLoader = async () =>{
   const response =  await fetch("https://api.github.com/users/mohit7424")
    const data = await response.json()
    return data
}