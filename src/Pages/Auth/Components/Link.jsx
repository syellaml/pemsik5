import { Link as RouterLink } from "react-router-dom";

// Pakai `to` untuk navigasi antar halaman (tanpa reload), atau `href` untuk link biasa
const Link = ({ to, href = "#", children, className = "", ...props }) => {
  const classes = `text-blue-500 hover:underline ${className}`;

  if (to) {
    return (
      <RouterLink to={to} className={classes} {...props}>
        {children}
      </RouterLink>
    );
  }

  return (
    <a href={href} className={classes} {...props}>
      {children}
    </a>
  );
};

export default Link;
