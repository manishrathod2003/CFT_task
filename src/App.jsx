import React , {useContext} from 'react';
import { PostProvider, PostContext } from './context/PostContext';
import CardList from './components/CardList';
import Pagination from './components/Pagination';
import "./styles.css";

const Main = () => {
  const { loading } = useContext(PostContext);
  
  if (loading) return <h2>Loading...</h2>;

  return (
   <>
   <CardList />
   <Pagination />
   </>
  );
};

function App(){
  return(
    <PostProvider>
      <Main />
    </PostProvider>
  );
};


export default App;