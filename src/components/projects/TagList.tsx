export function TagList({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((t) => (
        <li
          key={t}
          className="cursor-default rounded-[8px] border border-line px-[13px] py-2 text-[15px] transition-colors duration-200 hover:border-brand hover:bg-brand hover:text-on-brand"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}
