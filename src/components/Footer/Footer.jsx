import React from "react";
import "./Footer.scss";

const Footer = () => {
   const currentYear = new Date().getFullYear();

   return (
      <footer
         className="footer"
         role="contentinfo"
      >
         <p className="footer__body">{`${currentYear} InStock Inc. All Rights Reserved.`}</p>
      </footer>
   );
};

export default Footer;
