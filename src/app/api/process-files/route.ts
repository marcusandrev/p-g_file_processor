import { NextResponse } from "next/server";
import * as XLSX from "xlsx";

export async function POST(req: Request) {
  const formData = await req.formData();
  const firstFile = formData.get("firstFile") as File;
  const secondFile = formData.get("secondFile") as File;

  if (!firstFile || !secondFile) {
    return NextResponse.json({ error: "Files missing" }, { status: 400 });
  }

  // Read files as ArrayBuffer
  const firstBuffer = Buffer.from(await firstFile.arrayBuffer());
  const secondBuffer = Buffer.from(await secondFile.arrayBuffer());

  // Parse Excel
  const wb1 = XLSX.read(firstBuffer, { type: "buffer" });
  const wb2 = XLSX.read(secondBuffer, { type: "buffer" });

  const sheet1 = wb1.Sheets[wb1.SheetNames[0]];
  const sheet2 = wb2.Sheets[wb2.SheetNames[0]];

  const df1 = XLSX.utils.sheet_to_json<any>(sheet1);
  const df2 = XLSX.utils.sheet_to_json<any>(sheet2);

  // Create Promo ID
  const newEntries = df2.map((row: any) => ({
    "Promo ID": `${row.Scheme_Code}_${row.Promotion_Slab_Buy_Min}`,
    "Scheme Code": row.Scheme_Code,
    "Scheme Description": row.Description,
    Slab: row.Promotion_Slab_Description,
    Program: row.Scheme_Type,
    CoreOrMore: null,
  }));

  // Append
  const updated = [...df1, ...newEntries];

  // Convert back to worksheet
  const ws = XLSX.utils.json_to_sheet(updated);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

  // Write to buffer
  const out = XLSX.write(wb, { type: "buffer", bookType: "xlsx" });

  return new NextResponse(out, {
    status: 200,
    headers: {
      "Content-Disposition": 'attachment; filename="updated_first_file.xlsx"',
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    },
  });
}
