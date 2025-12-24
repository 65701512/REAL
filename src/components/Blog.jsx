import React from "react";
import "./blog/Blog.css"; // importando o CSS de responsividade
import Header from "./blog/Header";
import BlogIntro from "./BlogIntro"; // lembre-se: BlogIntro está dentro de components, não blog
import ODSSection from "./blog/ODSSection";
import MiniArticles from "./blog/MiniArticles";
import Interactivity from "./blog/Interactivity";
import Encaminhamento from "./blog/Encaminhamento";
import Closing from "./blog/Closing";

const Blog = () => {
  return (
    <div>
      <Header />
      <BlogIntro />
      <ODSSection />
      <MiniArticles />
      <Interactivity />
      <Encaminhamento />
      <Closing />
    </div>
  );
};

export default Blog;