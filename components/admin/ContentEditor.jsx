"use client";
import { useState } from "react";
import { api, revalidate } from "@/lib/clientApi";
import { CONTENT_DEFAULTS, mergeContent } from "@/lib/content";
import { CONTENT_SCHEMA } from "@/lib/contentSchema";
import { btn, ImageInput, Notice, PageHeader, TextInput, useNotice } from "./ui";
import LivePreview from "./LivePreview";

function FieldEditor({ field, value, onChange }) {
  if (field.type === "image") return <ImageInput label={field.label} value={value} onChange={onChange} />;
  if (field.type === "list") return <ListEditor field={field} value={value ?? []} onChange={onChange} />;
  return (
    <TextInput
      label={field.label}
      value={value}
      onChange={onChange}
      multiline={field.type === "textarea"}
      max={field.max}
      type={field.type === "url" ? "text" : undefined}
    />
  );
}

function ListEditor({ field, value, onChange }) {
  const update = (i, item) => onChange(value.map((v, j) => (j === i ? item : v)));
  const move = (i, d) => {
    const next = [...value];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    onChange(next);
  };
  const empty = Object.fromEntries(field.fields.map((f) => [f.key, f.type === "list" ? [] : ""]));
  return (
    <fieldset className="border border-zinc-200 rounded-lg p-4 space-y-3">
      <legend className="text-sm font-semibold px-1 w-auto" style={{ fontSize: "0.9rem", marginBottom: 0 }}>{field.label}</legend>
      {value.map((item, i) => (
        <div key={i} className="bg-zinc-50 rounded-md p-3 space-y-3 border border-zinc-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-500">{field.itemLabel} {i + 1}</span>
            <div className="flex gap-1">
              <button type="button" className={btn.ghost} disabled={i === 0} onClick={() => move(i, -1)} aria-label="Lên">↑</button>
              <button type="button" className={btn.ghost} disabled={i === value.length - 1} onClick={() => move(i, 1)} aria-label="Xuống">↓</button>
              <button type="button" className={btn.danger} onClick={() => onChange(value.filter((_, j) => j !== i))}>Xóa</button>
            </div>
          </div>
          {field.fields.map((f) => (
            <FieldEditor key={f.key} field={f} value={item[f.key]} onChange={(v) => update(i, { ...item, [f.key]: v })} />
          ))}
        </div>
      ))}
      <button type="button" className={btn.ghost} onClick={() => onChange([...value, empty])}>+ Thêm {field.itemLabel?.toLowerCase()}</button>
    </fieldset>
  );
}

export default function ContentEditor({ slug, saved }) {
  const schema = CONTENT_SCHEMA[slug];
  const [content, setContent] = useState(() => mergeContent(slug, saved));
  const [saving, setSaving] = useState(false);
  const [version, setVersion] = useState(0);
  const [notice, show] = useNotice();

  const save = async () => {
    setSaving(true);
    try {
      // Only keys defined in the schema are stored.
      const body = Object.fromEntries(schema.fields.map((f) => [f.key, content[f.key]]));
      await api.put(`/pages/${slug}`, { content: body });
      await revalidate([`page:${slug}`]);
      show("Đã lưu. Trang web cập nhật ngay.");
      setVersion((v) => v + 1);
    } catch (err) {
      show(err.message, true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <PageHeader title={`Giao diện: ${schema.title}`}>
        <a href={schema.paths[0]} target="_blank" className={btn.ghost}>Xem trang ↗</a>
        <button type="button" className={btn.ghost} onClick={() => confirm("Khôi phục nội dung mặc định? (chưa lưu cho tới khi bấm Lưu)") && setContent(CONTENT_DEFAULTS[slug])}>
          Mặc định
        </button>
        <button type="button" className={btn.primary} onClick={save} disabled={saving}>{saving ? "Đang lưu..." : "Lưu"}</button>
      </PageHeader>
      <div className="grid xl:grid-cols-2 gap-6 items-start">
        <div className="bg-white rounded-xl shadow-sm p-6 space-y-5 min-w-0">
          {schema.fields.map((f) => (
            <FieldEditor key={f.key} field={f} value={content[f.key]} onChange={(v) => setContent((c) => ({ ...c, [f.key]: v }))} />
          ))}
        </div>
        <div className="xl:sticky xl:top-4 min-w-0">
          <LivePreview path={schema.paths[0]} version={version} />
        </div>
      </div>
      <Notice notice={notice} />
    </div>
  );
}
