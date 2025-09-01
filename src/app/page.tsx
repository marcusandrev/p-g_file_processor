"use client";

import { useState } from "react";

export default function Home() {
  const [firstFile, setFirstFile] = useState<File | null>(null);
  const [secondFile, setSecondFile] = useState<File | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  const handleUpload = async () => {
    if (!firstFile || !secondFile) {
      alert("Please upload both files.");
      return;
    }

    const formData = new FormData();
    formData.append("firstFile", firstFile);
    formData.append("secondFile", secondFile);

    const res = await fetch("/api/process-files", {
      method: "POST",
      body: formData,
    });

    if (!res.ok) {
      alert("Error processing files.");
      return;
    }

    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    setDownloadUrl(url);
  };

  return (
    <main className="flex flex-col items-center p-8">
      <h1 className="text-2xl font-bold mb-4">Promo ID Generator</h1>

      <input
        type="file"
        accept=".xlsx"
        onChange={(e) => setFirstFile(e.target.files?.[0] || null)}
        className="mb-4"
      />
      <input
        type="file"
        accept=".xlsx"
        onChange={(e) => setSecondFile(e.target.files?.[0] || null)}
        className="mb-4"
      />

      <button
        onClick={handleUpload}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Process Files
      </button>

      {downloadUrl && (
        <a
          href={downloadUrl}
          download="updated_first_file.xlsx"
          className="mt-4 text-blue-600 underline"
        >
          Download Updated File
        </a>
      )}
    </main>
  );
}
