import React from "react";

import data from "../data/content";

export default function Footer() {
  const { name, name_fa } = data.profile;

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <span className="site-footer-meta">
          © {new Date().getFullYear()} {name}
          {name_fa && (
            <>
              {" · "}
              <span lang="fa" dir="rtl">
                {name_fa}
              </span>
            </>
          )}
        </span>
      </div>
    </footer>
  );
}
