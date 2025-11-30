import React from "react";
import "./App.css";
import Header from "./components/pages/Header/Header";
import Home from "./components/pages/Home/Home";
import Article from "./components/pages/Article/Article";
import Footer from "./components/pages/Footer/Footer";

function App() {
  const articles = [
    { id: 1, title: "مقاله اول", text: "درس اول" },
    { id: 2, title: "مقاله دوم", text: "درس دوم" },
    { id: 3, title: "مقاله سوم", text: "درس سوم" },
    { id: 4, title: "مقاله چهارم", text: "درس چهارم" },
    { id: 5, title: "مقاله پنجم", text: "درس پنجم" },
    { id: 6, title: "مقاله ششم", text: "درس ششم" },
    { id: 7, title: "مقاله هفتم", text: "درس هفتم" },
    { id: 8, title: "مقاله هشتم", text: "درس هشتم" }
  ];

  return (
    <div className="App">
      <Header />
      <Home />
      
      <div className="contaner">
        <div className="article">
          {articles.map(article => (
            <Article 
              key={article.id}
              title={article.title} 
              text={article.text} 
            />
          ))}
        </div>
      </div>
      
      <Footer />
    </div>
  );
}

export default App;