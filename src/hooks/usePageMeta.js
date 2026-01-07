import { useEffect } from "react";

function setOrCreateMeta(name, content) {
  let tag = document.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("name", name);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

export default function usePageMeta({ title, description, robots }) {
  useEffect(() => {
    if (title) document.title = title;
    if (description) setOrCreateMeta("description", description);

    if (robots) {
      setOrCreateMeta("robots", robots);
    } else {
      const existing = document.querySelector(`meta[name="robots"]`);
      if (existing) existing.setAttribute("content", "index,follow");
    }
  }, [title, description, robots]);
}
