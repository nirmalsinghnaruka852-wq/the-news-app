import React, { Component } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";

const Card = (props)=>{
  let currentNews = props.news; // Example variable
  let slicedText = currentNews
    ? currentNews.slice(0, 88)
    : "Description not available at the moment.";
  let currentTitle = props.title;
  let slicedTitle = currentNews
    ? currentTitle.slice(0, 45)
    : "Title not available at the moment.";
    const formatDate = (isoString) => {
      const date = new Date(isoString);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    };
    
    // Example Usage:
    const newData = formatDate();


    return <>
        <div className="relative max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 ">
          {/* Image */}
          <Link to="#">
            <img className="rounded-t-lg" src={props.imageUrl} alt="" />
          </Link>

          {/* Content */}
          <div className="p-5">
            <Link to={props.url} style={{ textDecoration: "none" }}>
              <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                {slicedTitle}
                {/* New Badge */}
                <span className="bg-blue-100  items-center justify-center text-blue-800 text-xs font-medium mx-2 px-2 py-0.5 rounded-full dark:bg-blue-900 dark:text-blue-300">
                  New
                </span>
              </h5>
            </Link>

            <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
              {slicedText}
            </p>

            {/* Notification Badge (Fixed Positioning) */}
            <div className="absolute top-2 right-2 flex items-center justify-center min-w-[1.5rem] h-[1.5rem] text-xs font-bold text-white bg-red-500 border-2 border-white rounded-full dark:border-gray-900 px-2 overflow-hidden text-ellipsis">
              {props.source}
            </div>
            <div className="flex  mb-3">
            <span className="bg-blue-100 text-blue-800 text-xs font-medium inline-flex items-center px-2.5 py-0.5 rounded-sm dark:bg-gray-700 dark:text-blue-400 border border-blue-400">
<svg className="w-2.5 h-2.5 me-1.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
<path d="M10 0a10 10 0 1 0 10 10A10.011 10.011 0 0 0 10 0Zm3.982 13.982a1 1 0 0 1-1.414 0l-3.274-3.274A1.012 1.012 0 0 1 9 10V6a1 1 0 0 1 2 0v3.586l2.982 2.982a1 1 0 0 1 0 1.414Z"/>
</svg>
{newData}
</span></div>

            {/* Read More Button */}
            <Link
              to={props.url}
              style={{textDecoration:"none",}}
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              Read more
              <svg
                className="rtl:rotate-180 w-3.5 h-3.5 ms-2"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 10"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M1 5h12m0 0L9 1m4 4L9 9"
                />
              </svg>
            </Link>
          </div>
        </div>
      </>
    
  }


Card.propTypes = {
  url: PropTypes.string,
  imageUrl: PropTypes.string,
  news: PropTypes.string,
  title: PropTypes.string,
  source: PropTypes.string, // Added missing prop validation for `title`
};

export default Card;
