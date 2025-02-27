"use client";
import { useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";
import { enqueueSnackbar, SnackbarProvider } from "notistack";
import { APITemplate } from "../../../component/API/Template.js";
import FileUpload from "../../../component/FileUpload.jsx";
import CustomEditor from "../../../component/Editor.jsx";

const Page = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");

  return <></>;
};

export default Page;
