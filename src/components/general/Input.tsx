"use client";
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { Form, Input, InputProps } from "antd";
import { Rule } from "antd/es/form";
import { RiEyeCloseLine } from "react-icons/ri";
import { IoClose, IoCloudUploadOutline } from "react-icons/io5";
import { NigeriaFlag } from "#assets/images";
import Image from "next/image";

type AppInputProps = InputProps & {
  name: string;
  label: React.ReactNode;
  placeholder: string;
  type?: "text" | "password" | "email" | "tel" | "phoneNo";
  value?: string | number;
  rules?: Rule[];
  onChange: React.ChangeEventHandler<HTMLInputElement>;
};

export const CustomInput: React.FC<AppInputProps> = ({
  name,
  placeholder,
  rules,
  type = "text",
  label,
  value,
  onChange,
  required = false,
  ...inputRest
}) => {
  const className = "!h-12.5 text-base";

  return (
    <Form.Item name={name} label={label} rules={rules} required={required}>
      {type === "text" || type === "email" || type === "tel" ? (
        <Input
          {...inputRest}
          placeholder={placeholder}
          type={type}
          className={`${className} ${type === "text" ? "capitalize" : ""}`}
          onChange={onChange}
        />
      ) : type === "phoneNo" ? (
        <div className="flex items-center gap-x-4">
          <Image
            src={NigeriaFlag}
            alt=""
            className="h-8 w-auto"
            loading="eager"
          />{" "}
          <Input
            placeholder="Phone Number"
            required
            type="tel"
            maxLength={11}
            className="!h-12.5 text-base"
            value={value}
            onChange={onChange}
          />
        </div>
      ) : (
        <Input.Password
          {...inputRest}
          placeholder={placeholder}
          className={className}
          onChange={onChange}
          iconRender={(_visible) => (
            <RiEyeCloseLine size={24} color="#969191" />
          )}
        />
      )}
    </Form.Item>
  );
};

type FileDropzoneProps = {
  value?: File | null;
  onChange?: (file: File | null) => void;
  hint: string;
  allowedExtensions: string[];
  onError?: (message: string) => void;
};

// Drag-and-drop file picker. Form.Item passes in value and onChange.
const FileDropzone: React.FC<FileDropzoneProps> = ({
  value,
  onChange,
  hint,
  allowedExtensions,
  onError,
}) => {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Preview only images; other files show the upload icon
  const previewUrl = useMemo(
    () =>
      value && value.type.startsWith("image/")
        ? URL.createObjectURL(value)
        : null,
    [value],
  );

  // Free the preview blob URL when the file changes or the field unmounts
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const clearInput = () => {
    if (inputRef.current) inputRef.current.value = "";
  };

  const selectFile = (file?: File | null) => {
    if (!file) return;

    const extension = file.name.toLowerCase().split(".").pop() ?? "";

    if (!allowedExtensions.includes(extension)) {
      onError?.(
        `Invalid file format. Only ${allowedExtensions
          .map((ext) => ext.toUpperCase())
          .join(", ")} files are allowed.`,
      );
      clearInput();
      return;
    }

    onChange?.(file);
  };

  const removeFile = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    clearInput();
    onChange?.(null);
  };

  return (
    <>
      <label
        htmlFor={inputId}
        data-testid="file-upload"
        className={`flex items-center gap-4 w-full rounded-xl border border-dashed px-4 py-4 cursor-pointer transition-colors duration-200 ${
          isDragging
            ? "border-purple-200 bg-purple-200/10"
            : "border-grey-100 bg-white hover:border-purple-200 hover:bg-purple-200/5"
        }`}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          selectFile(e.dataTransfer.files?.[0]);
        }}
      >
        <div className="h-14 w-14 shrink-0 rounded-full bg-purple-200/10 flex items-center justify-center overflow-hidden">
          {previewUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={previewUrl}
              alt="Selected file preview"
              className="h-full w-full object-cover"
            />
          ) : (
            <IoCloudUploadOutline size={26} color="#5b4bd8" />
          )}
        </div>

        <div className="min-w-0">
          {value ? (
            <>
              <p className="text-sm font-bold font-arial text-black-100 truncate">
                {value.name}
              </p>
              <p className="text-xs text-grey-100 font-arial mt-1">
                {(value.size / 1024).toFixed(1)} KB ·{" "}
                <span className="text-purple-200 font-medium">
                  Click to change
                </span>
              </p>
            </>
          ) : (
            <>
              <p className="text-sm font-bold font-arial text-black-100">
                <span className="text-purple-200">Click to upload</span> or drag
                and drop
              </p>
              <p className="text-xs text-grey-100 font-arial mt-1">{hint}</p>
            </>
          )}
        </div>

        {value && (
          <button
            type="button"
            aria-label="Remove file"
            className="ml-auto shrink-0 h-8 w-8 rounded-full flex items-center justify-center hover:bg-red/10 transition-colors"
            onClick={removeFile}
          >
            <IoClose size={18} color="#77767D" />
          </button>
        )}
      </label>

      <input
        id={inputId}
        ref={inputRef}
        type="file"
        accept={allowedExtensions.map((ext) => `.${ext}`).join(",")}
        style={{ display: "none" }}
        onChange={(e) => selectFile(e.target.files?.[0])}
      />
    </>
  );
};

type AppFileUploadProps = {
  name: string;
  label: React.ReactNode;
  hint?: string;
  allowedExtensions?: string[];
  rules?: Rule[];
  required?: boolean;
  onChange?: (file: File | null) => void;
  onError?: (message: string) => void;
};

export const CustomFileUpload: React.FC<AppFileUploadProps> = ({
  name,
  label,
  hint,
  allowedExtensions = ["png", "jpg", "jpeg"],
  rules,
  required = false,
  onChange,
  onError,
}) => {
  return (
    <Form.Item name={name} label={label} rules={rules} required={required}>
      <FileDropzone
        hint={
          hint ?? allowedExtensions.map((ext) => ext.toUpperCase()).join(", ")
        }
        allowedExtensions={allowedExtensions}
        onChange={onChange}
        onError={onError}
      />
    </Form.Item>
  );
};
