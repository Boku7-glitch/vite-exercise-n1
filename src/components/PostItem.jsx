import React from "react";

function PostItem({ post }) {
    return (
        <div className="post-item">
            <h4>{post.title}</h4>
            <p>{post.body}</p>
        </div>
    );
}

export default PostItem;

