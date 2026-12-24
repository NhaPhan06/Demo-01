"use client";
import { useMemo, useRef } from "react";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";
import { uploadImage } from "@/lib/clientApi";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false, loading: () => <p>Đang tải trình soạn thảo...</p> });

// Images inserted in the text are uploaded to the API instead of being embedded as base64 in the HTML.
export default function RichText({ value, onChange, onError }) {
  const quillRef = useRef(null);
  const modules = useMemo(
    () => ({
      toolbar: {
        container: [
          [{ header: [2, 3, 4, false] }],
          ["bold", "italic", "underline", "blockquote"],
          [{ list: "ordered" }, { list: "bullet" }],
          [{ align: [] }],
          ["link", "image", "video"],
          ["clean"],
        ],
        handlers: {
          image() {
            const input = document.createElement("input");
            input.type = "file";
            input.accept = "image/jpeg,image/png,image/webp";
            input.onchange = async () => {
              const file = input.files?.[0];
              if (!file) return;
              try {
                const url = await uploadImage(file);
                const editor = this.quill;
                const range = editor.getSelection(true);
                editor.insertEmbed(range.index, "image", url, "user");
              } catch (err) {
                onError?.(err.message);
              }
            };
            input.click();
          },
        },
      },
    }),
    [onError]
  );
  return (
    <div className="bg-white">
      <ReactQuill ref={quillRef} theme="snow" value={value} onChange={onChange} modules={modules} style={{ minHeight: 300 }} />
    </div>
  );
}
