import * as pdfjsLib from 'pdfjs-dist';

// Use correct CDN path with available version
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

export async function extractTextFromFile(file: File): Promise<string> {
  const maxSize = 10 * 1024 * 1024; // 10MB
  
  if (file.size > maxSize) {
    throw new Error('File size exceeds 10MB limit');
  }

  if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) {
    return extractTextFromPDF(file);
  } else if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
    return extractTextFromTxt(file);
  } else {
    throw new Error('Unsupported file type. Please use PDF or TXT files.');
  }
}

async function extractTextFromPDF(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  
  let fullText = '';
  
  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const textContent = await page.getTextContent();
    const pageText = textContent.items
      .map((item: any) => item.str)
      .join(' ');
    fullText += pageText + '\n';
  }

  return cleanText(fullText);
}

async function extractTextFromTxt(file: File): Promise<string> {
  const text = await file.text();
  return cleanText(text);
}

function cleanText(text: string): string {
  // Remove extra whitespace and newlines
  return text
    .replace(/\s+/g, ' ')
    .replace(/\n\n+/g, '\n')
    .trim();
}