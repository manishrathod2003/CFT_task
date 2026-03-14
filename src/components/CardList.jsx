import React, {useContext} from 'react';
import {PostContext} from "../context/PostContext";
import Card from "./Card";

const CardList = () => {
    const {currentPosts, deletePost} = useContext(PostContext);
  return (
    <>
        <div className='grid'>
            {currentPosts.map((post) => (
                <Card key={post.id} post={post} deletePost={deletePost} />
            )
            
            )}
        </div>
    </>
  )
}

export default CardList;