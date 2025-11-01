import React, { useEffect, useState } from "react";
import PostItem from "./PostItem";

function PostList({ userId }) {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
            .then(res => res.json())
            .then(data => setPosts(data))
            .catch(err => console.error("Error fetching posts:", err));
    }, [userId]);

    return (
        <div className="post-list">
            <h3>User {userId} Posts:</h3>
            {posts.map(post => (
                <PostItem key={post.id} post={post} />
            ))}
        </div>
    );
}

export default PostList;

