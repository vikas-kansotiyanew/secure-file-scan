import { getChannel } from '../config/rabbitmq';
import FileModel from '../models/File';
import mongoose from 'mongoose';
import amqp from 'amqplib';
import fs from 'fs';
import path from 'path';
import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';

async function extractText(filePath: string): Promise<string> {
  const ext = path.extname(filePath).toLowerCase();

  try {
    if (ext === '.pdf') {
      const dataBuffer = fs.readFileSync(filePath);
      const pdfData = await pdfParse(dataBuffer);
      return pdfData.text;
    }

    if (ext === '.docx') {
      const result = await mammoth.extractRawText({ path: filePath });
      return result.value;
    }

    if (ext === '.txt') {
      return fs.readFileSync(filePath, 'utf8');
    }
  } catch (error) {
    console.error(`Failed to extract text from file: ${filePath}`, error);
  }

  return ''; 
}

export const enqueueScanJob = async (fileId: string) => {
  const channel = getChannel();
  if (!channel) return console.error('RabbitMQ channel not ready');

  channel.sendToQueue('scanQueue', Buffer.from(fileId));
  console.log(`📤 Job queued for file: ${fileId}`);
};

export const startWorker = async () => {
  const channel = getChannel();
  if (!channel) return console.error('RabbitMQ channel not ready');

  await channel.consume('scanQueue', async (msg: amqp.ConsumeMessage | null) => {
    if (!msg) return;

    const fileId = msg.content.toString();
    console.log(`👷‍♀️ Scanning file: ${fileId}`);

    const file = await FileModel.findById(fileId);
    if (!file) return;

    // Simulate delay
    await new Promise((resolve) => setTimeout(resolve, 2000 + Math.random() * 3000));

    // Try to read file contents
    const content = await extractText(file.path);
    const keywords = ['rm -rf', 'eval', 'bitcoin'];
    const infected = keywords.some((kw) => content.toLowerCase().includes(kw));

    file.status = 'scanned';
    file.result = infected ? 'infected' : 'clean';
    file.scannedAt = new Date();
    await file.save();

    console.log(`Scanned: ${fileId}, Result: ${file.result}`);
    channel.ack(msg);
  });

  console.log('👷 Worker is listening for scan jobs...');
};
