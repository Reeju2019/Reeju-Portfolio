const TagList = ({ items, label }) => (
  <ul className="flex flex-wrap gap-2" aria-label={label}>
    {items.map((item) => (
      <li key={item} className="tag">
        {item}
      </li>
    ))}
  </ul>
);

export default TagList;
