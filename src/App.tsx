import './App.css'
import UserList from "./UserList.tsx";
import {Route, Routes} from "react-router-dom";
import Home from "./Home.tsx";
import PostList from "./PostList.tsx";
import PostDetail from "./PostDetail.tsx";
import About from "./About.tsx";
import NotFound from "./NotFound.tsx";

function App() {
  return (
    <>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/posts" element={<PostList />} />
            <Route path="/posts/:id" element={<PostDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    </>
  )
}

export default App
