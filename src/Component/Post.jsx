import React from "react";
import { HiOutlineDotsVertical } from "react-icons/hi";
import { SlLike } from "react-icons/sl";
import { CiShare2 } from "react-icons/ci";
import { FaRegComment } from "react-icons/fa";

import "../index.css";

const Post = ({data,bgColor, color}) => {
  return (
    <>
      <div className="post_container" style={{
        backgroundColor :`${bgColor}`,
        color : `${color}`
      }}>
        <div className="person">
          <div className="author">
            <div className="img">
              <img
                src={data.pImg}
                alt=""
              />
            </div>
            <div className="text">
              <h3>{data.userName}</h3>
              <p>{data.title}.</p>
            </div>
          </div>
          <div className="dot">
            <HiOutlineDotsVertical />
          </div>
        </div>
        <p>
          {data.description}
        </p>
        <div className="post_img">
          <img
            src={data.mImg}
            alt=""
          />
        </div>
        <div className="like_comment">
          <div className="like">
            <SlLike  className="items"/>{data.like}k
          </div>
          <div className="share">
            <CiShare2 className="items" />{data.share}k
          </div>
          <div className="comments">
            <FaRegComment className="items" />{data.comment}k
          </div>
        </div>
      </div>
    </>
  );
};

export default Post;
