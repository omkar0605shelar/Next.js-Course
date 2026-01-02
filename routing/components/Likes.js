"use client";
import React from "react";
import { useState } from "react";

function Likes() {
  const [likeCount, setLikeCount] = useState(0);
  return (
    <div onClick={() => setLikeCount(likeCount+1 ) }>
      {likeCount} Likes
    </div>
  );
}

export default Likes;
