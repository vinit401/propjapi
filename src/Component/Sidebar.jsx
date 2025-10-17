import React from "react";
import { FaHome } from "react-icons/fa";
import { IoMdNotifications } from "react-icons/io";
import { RiShoppingBag3Line } from "react-icons/ri";
import { BsChatDots } from "react-icons/bs";
import { AiOutlineWallet } from "react-icons/ai";
import { MdOutlineSubscriptions } from "react-icons/md";
import { CgProfile } from "react-icons/cg";
import { TbLogout } from "react-icons/tb";

const Sidebar = ({bgColor, color}) => {
  return (
    <>
      <div className="side_bar_content" style={{
        backgroundColor :`${bgColor}`,
        color : `${color}`
      }}>
        <div className="top_content">
          <div className="items">
            <FaHome className="icons" />
            Home
          </div>
          <div className="items">
            <IoMdNotifications className="icons" />
            Notification
          </div>
          <div className="items">
            <RiShoppingBag3Line className="icons" />
            Shop
          </div>
          <div className="items">
            <BsChatDots className="icons" />
            Conversation
          </div>
          <div className="items">
            <AiOutlineWallet className="icons"/>
            Wallet
          </div>
          <div className="items">
            <MdOutlineSubscriptions className="icons"/>
            Subscription
          </div>
          <div className="items">
            <CgProfile className="icons" />
            My Profile
          </div>
        </div>
        <div className="bottom_content items">
          <TbLogout className="icons"/>
          Log Out
        </div>
      </div>
    </>
  );
};

export default Sidebar;
