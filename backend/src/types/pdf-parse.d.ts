declare module 'pdf-parse' {
  interface PDFData {
    text: string;
  }

  function pdfParse(buffer: Buffer): Promise<PDFData>;

  export = pdfParse;
}
