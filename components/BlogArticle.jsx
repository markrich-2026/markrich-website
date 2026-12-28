// Shared building blocks for blog posts

// The h2/h3/h4 levels come from the SEO doc; sizes step down with the level
const sizes = {
  h2: "text-3xl md:text-2xl mt-6",
  h3: "text-2xl md:text-xl mt-4",
  h4: "text-xl md:text-lg mt-4",
};

export const BlogHeading = ({ as: Tag = "h2", children }) => (
  <Tag className={`font-semibold tracking-tight text-[#18181B] ${sizes[Tag]}`}>
    {children}
  </Tag>
);

// Bulleted list; items are plain strings or [label, text] pairs
export const BlogList = ({ items }) => (
  <ul className="flex flex-col gap-3">
    {items.map((item) => {
      const [label, text] = Array.isArray(item) ? item : [null, item];
      return (
        <li key={label || text} className="flex gap-3">
          <span className="mt-[10px] h-2 w-2 shrink-0 rounded-full bg-[#F58A07]" />
          <p>
            {label && <span className="font-semibold">{label}: </span>}
            {text}
          </p>
        </li>
      );
    })}
  </ul>
);

// <details> keeps the answers in the page HTML even while closed
export const BlogFaqs = ({ faqs }) => (
  <div className="flex flex-col gap-4">
    {faqs.map((faq) => (
      <details
        key={faq.question}
        className="group rounded-2xl border border-[#E5E7EB] bg-white p-6 md:p-5"
      >
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
          <h5 className="text-lg font-medium group-open:text-[#F58A07] md:text-base">
            {faq.question}
          </h5>
          <span aria-hidden="true" className="text-2xl leading-none text-[#F58A07]">
            <span className="group-open:hidden">+</span>
            <span className="hidden group-open:inline">−</span>
          </span>
        </summary>
        <p className="mt-4 text-[#52525B]">{faq.answer}</p>
      </details>
    ))}
  </div>
);
