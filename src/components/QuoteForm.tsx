import { useMemo, useState } from "react";
import { App, AutoComplete, DatePicker, Form, Select } from "antd";
import { MapPin } from "lucide-react";
import type { Dayjs } from "dayjs";
import dayjs from "dayjs";
import { Badge } from "rizzui/badge";
import { Button } from "rizzui/button";
import { Input } from "rizzui/input";
import { Textarea } from "rizzui/textarea";
import { company, propertyTypes, services } from "../data/site";
import {
  clearQuoteDraft,
  readQuoteDraft,
  saveQuote,
  saveQuoteDraft,
  whatsappLink,
  type QuoteDraft,
  type StoredQuote,
} from "../lib/quote";

type FormValues = {
  name: string;
  phone: string;
  email?: string;
  from: string;
  to: string;
  date?: Dayjs;
  service: string;
  property?: string;
  details?: string;
};

function toDraft(values: FormValues): QuoteDraft {
  return {
    name: values.name?.trim() ?? "",
    phone: values.phone?.trim() ?? "",
    email: values.email?.trim() ?? "",
    from: values.from?.trim() ?? "",
    to: values.to?.trim() ?? "",
    date: values.date ? values.date.format("YYYY-MM-DD") : "",
    service: values.service ?? "",
    property: values.property ?? "",
    details: values.details?.trim() ?? "",
  };
}

export function QuoteForm({ presetSlug = "", presetTo = "" }: { presetSlug?: string; presetTo?: string }) {
  const { message } = App.useApp();
  const [form] = Form.useForm<FormValues>();
  const [last, setLast] = useState<StoredQuote | null>(null);
  const presetTitle = services.find((item) => item.slug === presetSlug)?.title ?? "";
  const draft = useMemo(() => readQuoteDraft(), []);

  const areaOptions = [
    "DHA",
    "Bahria Town",
    "Johar Town",
    "Model Town",
    "Wapda Town",
    "Gulberg",
    "Garden Town",
    "Askari",
    "Cantt",
    "Township",
    "Another Lahore area",
  ].map((value) => ({ value }));

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <Badge variant="flat" color="primary" size="md">
            Free quote
          </Badge>
          <h2 className="mt-2 text-2xl font-extrabold text-navy md:text-3xl">Tell us about the move</h2>
          <p className="mt-1 text-sm text-copy">Pickup and drop-off are inside Lahore. Almost every area of the city is fine.</p>
        </div>
        <a href={`tel:${company.phoneTel}`} className="text-sm font-bold text-navy">
          Prefer to talk? {company.phoneDisplay}
        </a>
      </div>
      {draft ? (
        <p className="mb-4 rounded-xl bg-sand px-3 py-2 text-sm text-navy">
          Restored from this browser’s memory cache. You can finish the form where you left it.
        </p>
      ) : null}
      {last ? (
        <p className="mb-4 rounded-xl bg-[#e5f6ec] px-3 py-2 text-sm text-navy">
          Saved on this device. WhatsApp should open with your details.{" "}
          <a className="font-bold text-[#178746]" href={whatsappLink(last)} target="_blank" rel="noreferrer">
            Send it again
          </a>
        </p>
      ) : null}
      <Form<FormValues>
        form={form}
        layout="vertical"
        requiredMark={false}
        size="large"
        className="quote-form"
        initialValues={{
          name: draft?.name ?? "",
          phone: draft?.phone ?? "",
          email: draft?.email ?? "",
          from: draft?.from ?? "",
          to: draft?.to || presetTo,
          service: draft?.service || presetTitle,
          property: draft?.property,
          details: draft?.details ?? "",
          date: draft?.date ? dayjs(draft.date) : undefined,
        }}
        onValuesChange={(_, all) => saveQuoteDraft(toDraft(all))}
        onFinish={(values) => {
          const stored = saveQuote(toDraft(values));
          clearQuoteDraft();
          setLast(stored);
          window.open(whatsappLink(stored), "_blank", "noopener,noreferrer");
          message.success("Quote saved. WhatsApp is opening with your details.");
          form.resetFields();
          if (presetTitle) form.setFieldValue("service", presetTitle);
        }}
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Form.Item name="name" rules={[{ required: true, message: "Enter your name" }]}>
            <Input label="Full name" placeholder="Your name" size="lg" variant="outline" />
          </Form.Item>
          <Form.Item
            name="phone"
            rules={[
              { required: true, message: "Enter a phone number" },
              { pattern: /^[0-9+\-\s]{10,}$/, message: "Use at least 10 digits" },
            ]}
          >
            <Input label="Phone" placeholder="03xx-xxxxxxx" type="tel" size="lg" variant="outline" />
          </Form.Item>
          <Form.Item name="email" rules={[{ type: "email", message: "Enter a valid email" }]}>
            <Input label="Email" placeholder="Optional" type="email" size="lg" variant="outline" />
          </Form.Item>
          <Form.Item name="service" label="Service" rules={[{ required: true, message: "Choose a service" }]}>
            <Select
              placeholder="Select a service"
              options={services.map((item) => ({ value: item.title, label: item.title }))}
            />
          </Form.Item>
          <Form.Item
            name="from"
            label={<span className="inline-flex items-center gap-1.5"><MapPin size={14} className="text-brand" /> Moving from</span>}
            rules={[{ required: true, message: "Where are we picking up?" }]}
          >
            <AutoComplete className="place-field w-full" options={areaOptions} placeholder="DHA, Township, address" />
          </Form.Item>
          <Form.Item
            name="to"
            label={<span className="inline-flex items-center gap-1.5"><MapPin size={14} className="text-brand" /> Moving to</span>}
            rules={[{ required: true, message: "Where are we going?" }]}
          >
            <AutoComplete className="place-field w-full" options={areaOptions} placeholder="Bahria Town, Gulberg, address" />
          </Form.Item>
          <Form.Item name="date" label="Moving date">
            <DatePicker className="w-full" format="DD MMM YYYY" />
          </Form.Item>
          <Form.Item name="property" label="Property">
            <Select
              allowClear
              placeholder="Apartment, house, office..."
              options={propertyTypes.map((value) => ({ value, label: value }))}
            />
          </Form.Item>
          <Form.Item name="details" className="md:col-span-2">
            <Textarea
              label="Move details"
              placeholder="Rooms, floors, AC units, heavy furniture"
              rows={4}
              size="lg"
              variant="outline"
            />
          </Form.Item>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Button type="submit" size="lg" className="btn-brand h-12 px-6">
            Request free quote
          </Button>
          <a
            className="text-sm font-semibold text-copy"
            href={`https://wa.me/${company.whatsapp}`}
            target="_blank"
            rel="noreferrer"
          >
            Or message {company.phoneDisplay} on WhatsApp
          </a>
        </div>
      </Form>
    </div>
  );
}
