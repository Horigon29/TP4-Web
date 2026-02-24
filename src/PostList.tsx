import {useEffect, useState} from "react";

function PostList() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        async function fetchPosts() {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');
                const data = await response.json();
                setPosts(data);

            } catch (err: { message: string } | any) {
                console.error('Erreur de fetch:', err);
            }
        }
        fetchPosts();
    },[]);
    return(
        <>
        <ul>
            {posts.map(post=> <li key={post.id}>{post.title}</li>)}
        </ul>
        </>
    );
}

export default PostList;