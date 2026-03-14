import {createContext, useState, useEffect} from 'react' ;
import axios from "axios" ;

export const PostContext = createContext();

export const PostProvider = ({ children }) => {

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1) ;

    const postsPerPage = 6;

    useEffect(() => {
        fetchPosts();
    }, []);
 
    const fetchPosts = async () => {
        const res = await axios.get(
          "https://jsonplaceholder.typicode.com/posts"
        );

        setTimeout(() => {
            setPosts(res.data);
            setLoading(false);
        }, 5000);
    };

    const deletePost = (id) => {
        const filtered = posts.filter((post) => post.id !== id);
        setPosts(filtered);
    };

    const indexOfLast = page * postsPerPage;
    const indexOfFirst = indexOfLast - postsPerPage;

    const currentPosts = posts.slice(indexOfFirst, indexOfLast);

    return(
        <PostContext.Provider
           value={{
            loading,
            currentPosts,
            posts,
            page,
            setPage,
            postsPerPage,
            deletePost,
           }}
        >
            {children}
        </PostContext.Provider>

    );

};
