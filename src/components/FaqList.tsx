import { Collapse } from "antd";
import type { Faq } from "../data/site";

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <Collapse
      accordion
      bordered={false}
      className="faq-collapse"
      defaultActiveKey={items[0] ? [items[0].q] : []}
      items={items.map((item) => ({
        key: item.q,
        label: item.q,
        children: <p className="leading-relaxed">{item.a}</p>,
      }))}
    />
  );
}
