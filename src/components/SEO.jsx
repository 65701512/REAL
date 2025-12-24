import React from "react";
import { Helmet } from "react-helmet";

const SEO = ({ index = true }) => {
  return (
    <Helmet>
      <meta
        name="robots"
        content={index ? "index, follow" : "noindex, nofollow"}
      />
    </Helmet>
  );
};

export default SEO;