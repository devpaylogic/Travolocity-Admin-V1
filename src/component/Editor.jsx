"use client";
import { useRef } from "react";
import { Editor } from "@tinymce/tinymce-react";
import { APITemplate } from "./API/Template";

export default function CustomEditor({ height = 200, value, onChange }) {
  const editorRef = useRef(null);

  const log = () => {
    if (editorRef.current) {
      console.log(editorRef.current.getContent());
    }
  };

  return (
    <>
      <Editor
        value={value}
        onEditorChange={onChange}
        apiKey="ygj79f0wmvt21nlf5s2mbozjr2n3s3wxdnvf5ze2o2u9o3dt"
        onInit={(_evt, editor) => (editorRef.current = editor)}
        initialValue="<p>This is the initial content of the editor.</p>"
        init={{
          height: height,
          menubar: true,
          plugins: [
            "advlist",
            "autolink",
            "lists",
            "link",
            "image",
            "charmap",
            "preview",
            "anchor",
            "searchreplace",
            "visualblocks",
            "code",
            "fullscreen",
            "insertdatetime",
            "media",
            "table",
            "code",
            "editimage",
            "help",
            "wordcount",
          ],
          toolbar:
            "blocks | image | " +
            "bold italic forecolor | alignleft aligncenter " +
            "alignright alignjustify  | bullist numlist outdent indent | " +
            "removeformat | help",
          content_style:
            "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }",

          // Image upload configuration for local file system
          file_picker_callback: function (callback, value, meta) {
            if (meta.filetype === "image") {
              const input = document.createElement("input");
              input.setAttribute("type", "file");
              input.setAttribute("accept", "image/*");

              input.onchange = async function () {
                const file = input.files[0];
                const formData = new FormData();
                formData.append("image", file);

                try {
                  // Send the image file to the server via an API endpoint
                  const response = await APITemplate(
                    "blog/upload/image",
                    "POST",
                    formData
                  );

                  // Insert the image URL into the editor
                  callback(response.data.url, { alt: file.name });
                } catch (error) {
                  console.error("Image upload failed:", error);
                }
              };

              input.click();
            }
          },
        }}
      />
      {/* <button onClick={log} style={{ marginTop: "10px" }}>
        Log editor content
      </button> */}
    </>
  );
}
