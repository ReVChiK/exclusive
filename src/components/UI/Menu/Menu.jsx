import MenuItem from "../MenuItem/MenuItem";

const menu_link = [
  { id: 1, linkText: "Woman’s Fashion" },
  { id: 2, linkText: "Men’s Fashion" },
  { id: 3, linkText: "Electronics" },
  { id: 4, linkText: "Home & Lifestyle" },
  { id: 5, linkText: "Medicine" },
  { id: 6, linkText: "Sports & Outdoor" },
  { id: 7, linkText: "Baby’s & Toys" },
  { id: 8, linkText: "Groceries & Pets" },
  { id: 9, linkText: "Health & Beauty" },
];

function Menu() {
  return (
    <ul className="advertisement__menu">
      {menu_link.map(({ id, linkText }) => (
        <MenuItem key={id} linkText={linkText} />
      ))}
    </ul>
  );
}

export default Menu;
