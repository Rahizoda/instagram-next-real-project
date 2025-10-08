"use client";
import useHome from "@/store/pages/home/store";
import { useEffect } from "react";
import RecipeReviewCard from "./CardComponetnt";

export default function Post() {
  const { getPost, posts , getMyPost , mypost } = useHome();
  const dataPost = [...posts , ...mypost]
  console.log(dataPost)
  
  useEffect(() => {
    getPost();
    getMyPost()
  }, [getPost]);

  return (
    <div className="w-full mx-auto mt-6 flex flex-col gap-6">
      {dataPost.map((post) => (
          <>
          <RecipeReviewCard post={post} />
      </>
        
      ))}
    </div>
  );
}
