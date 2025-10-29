import React, { useState, useEffect } from "react";
import Card from "./card";
import Button from "./button";
import Alert from "./alert";
import Loading from "./loading";
import LoadingBar from "react-top-loading-bar";

const Middle = ({ category }) => {
  // State variables
  const [articles, setArticles] = useState([]); 
  const [totalResults, setTotalResults] = useState(0);
  const [page, setPage] = useState(1);
  const [messageText, setMessageText] = useState(null);
  const [type, setType] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  // API Key (replace with your actual API key)
  const API_KEY = "f46cf2de38b74bb8a619a35f1f11b1ef";

  // Function to fetch news data
  const fetchNews = async () => {
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${API_KEY}&page=${page}&pageSize=20`;

    setLoading(true);
    setProgress(10);

    try {
      let response = await fetch(url);
      let newsData = await response.json();

      if (newsData.status === "error") {
        throw new Error(newsData.message);
      }

      setArticles(newsData.articles || []);
      setTotalResults(newsData.totalResults || 0);
    } catch (error) {
      console.error("Error fetching news:", error.message);
      setAlert(error.message, "error");
    } finally {
      setLoading(false);
      setProgress(100);
    }
  };

  // Fetch news when the component mounts or when category/page changes
  useEffect(() => {
    fetchNews();
  }, [category, page]);

  // Pagination functions
  const nextPage = () => {
    let maxPages = Math.ceil(totalResults / 20);
    if (page >= maxPages) {
      setAlert("You are already on the last page!", "success");
    } else {
      setPage(page + 1);
    }
    window.scrollTo(0, 0);
  };

  const prevPage = () => {
    if (page === 1) {
      setAlert("You are already on the first page!", "success");
    } else {
      setPage(page - 1);
    }
    window.scrollTo(0, 0);
  };

  // Alert function
  const setAlert = (message, type) => {
    setMessageText(message);
    setType(type);
    setTimeout(() => {
      setMessageText(null);
      setType(null);
    }, 2000);
    window.scrollTo(0, 0);
  };

  return (
    <>
      <Alert messageText={messageText} type={type} />
      <LoadingBar color="#f11946" progress={progress} />
        {loading && <Loading />}
      {/* News Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 my-5">
       
        {!loading &&
          articles.length > 0 &&
          articles.map((element, index) => (
            <div key={index} className="p-3 rounded-lg">
              <Card
                imageUrl={
                  element.urlToImage ||
                  "https://via.placeholder.com/150"
                }
                title={element.title}
                news={element.description}
                source={element.source.name}
                url={element.url}
                time={element.publishedAt}
              />
            </div>
          ))}
      </div>

      {/* Pagination Buttons */}
      <Button prevPageLoder={prevPage} nextPageLoder={nextPage} />
    </>
  );
};

export default Middle;
