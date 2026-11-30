import { Link as RouterLink } from "react-router-dom";

const Link = ({ to, href = "#", children, className = "", ...props }) => {
  const baseClass = `text-blue-500 hover:underline ${className}`;

  if (to) {
    return (
      <RouterLink to={to} className={baseClass} {...props}>
        {children}
      </RouterLink>
    );
  }

  return (
    <a href={href} className={baseClass} {...props}>
      {children}
    </a>
  );
};

export default Link;
