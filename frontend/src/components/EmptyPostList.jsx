import React from 'react';
import './EmptryPostList.css';

function EmptyPostList() {
    return (
        <p className="empty-post-list">
            조회된 게시글이 없습니다.
        </p>
    )
}

export default EmptyPostList;