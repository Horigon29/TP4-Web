import {Link} from "react-router-dom";

function Home() {
    return(
        <>
            <h1>Bienvenue</h1>
            <Link to="/posts">Post</Link>
            <Link to="/about">About</Link>
        </>
    );
}

export default Home;