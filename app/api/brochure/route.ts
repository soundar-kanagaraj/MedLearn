import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

export async function GET() {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([600, 400]);
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontSize = 12;

  const text = `MedLearn Neuro MRI Fellowship - Brochure (Dummy)
---------------------------------------------------------
Program Overview:
- 6-month CPD-accredited fellowship
- 150+ hours, 150+ real-life cases
- Global faculty, DICOM emulator, live sessions

Visit #modules, #faculty, and #registration on the website for details.
`;

  page.drawText(text, {
    x: 50,
    y: 350,
    size: fontSize,
    font,
    color: rgb(0, 0, 0),
  });

  const pdfBytes = await pdfDoc.save();

  return new Response(pdfBytes, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="MedLearn-Neuro-MRI-Fellowship-Brochure.pdf"',
    },
  });
}
