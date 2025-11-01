import React, { useState } from "react";
import PostList from "./PostList";

function UserCard({ user }) {
    const [showPosts, setShowPosts] = useState(false);

    return (
        <div className="user-card">
            <h2>{user.name}</h2>
            <p>Email: {user.email}</p>
            <button onClick={() => setShowPosts(!showPosts)}>
                {showPosts ? "Hide Posts" : "Show Posts"}
            </button>

            {showPosts && <PostList userId={user.id} />}
        </div>
    );
}

export default UserCard;
