import React, { useContext } from 'react'
import { PostContext } from '../context/PostContext';

const Pagination = () => {
    const {posts, postsPerPage, page, setPage} = useContext(PostContext);

    const totalPages = Math.ceil(posts.length / postsPerPage) ;

     const visiblePages = Math.min(3,totalPages);


  return (
    <>
    <div className='pagination'>
        <button disabled={page === 1}
        onClick={() => setpage(page - 1)}>
            Prev
        </button>

       


        {[...Array(visiblePages)].map((_,i) => (
            <button
             key={i}
             className={page === i + 1 ? "active" : ""}
             onClick={() => setPage(i+1)}
             >
                {i+1}
             </button>
        ) ) }

        <button
         disabled={page === totalPages}
         onClick={() => setPage(page + 1)}
        >
            Next
        </button>
    </div>
    </>
  )
}

export default Pagination;