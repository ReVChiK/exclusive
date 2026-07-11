import { Link } from "react-router-dom";
import "./logo.scss";

function Logo(props) {
  const { className, color, name } = props;
  return (
    <Link to="/" className={`${className}__logo`} style={{ color: color }}>
      {name}
    </Link>
  );
}

export default Logo;
