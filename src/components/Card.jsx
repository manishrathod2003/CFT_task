import React from 'react';
import { FaTimes } from "react-icons/fa";

const Card = ({ post, deletePost}) => {
  return (
    <>
    <div className="card">
        <button className="delete" onClick={() => deletePost(post.id)}>
            <FaTimes />
        </button>

        <h3>{post.title}</h3>
        <p>{post.body}</p>
        
        <img  src={'https://picsum.photos/200?random=${post.id}'} alt='post' />

    </div>
    </>
  )
}

export default Card