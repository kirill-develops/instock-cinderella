import React from "react";
import "./PageLayout.scss";

export default function PageLayout({ children }) {
   return (
      <main
         id="main-content"
         className="page-layout"
      >
         <div className="page-layout__inner">{children}</div>
      </main>
   );
}
