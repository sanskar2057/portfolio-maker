"use client";

import { CKEditor } from "@ckeditor/ckeditor5-react";

import {
    ClassicEditor,
    Bold,
    Essentials,
    Italic,
    Paragraph,
    Link,
    List,
    Heading,
    Image,
    ImageToolbar,
    ImageCaption,
    ImageStyle,
    ImageResize,
    ImageUpload,
    PictureEditing,
    Base64UploadAdapter,
} from "ckeditor5";

import "ckeditor5/ckeditor5.css";

export default function RichTextEditor({
    value,
    onChange,
}: {
    value: string;
    onChange: (value: string) => void;
}) {
    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-2">
            <CKEditor
                editor={ClassicEditor}
                data={value}
                config={{
                    licenseKey: "GPL",

                    plugins: [
                        Essentials,
                        Paragraph,
                        Bold,
                        Italic,
                        Link,
                        List,
                        Heading,

                        Image,
                        ImageToolbar,
                        ImageCaption,
                        ImageStyle,
                        ImageResize,
                        ImageUpload,
                        PictureEditing,

                        Base64UploadAdapter,
                    ],

                    toolbar: [
                        "heading",
                        "|",
                        "bold",
                        "italic",
                        "link",
                        "|",
                        "bulletedList",
                        "numberedList",
                        "|",
                        "uploadImage",
                        "|",
                        "undo",
                        "redo",
                    ],

                    image: {
                        toolbar: [
                            "imageTextAlternative",
                            "toggleImageCaption",
                            "|",
                            "imageStyle:inline",
                            "imageStyle:block",
                            "imageStyle:side",
                        ],
                    },
                }}
                onChange={(_, editor) => {
                    onChange(editor.getData());
                }}
            />
        </div>
    );
}