/**
 * Script para comprimir vídeos usando compressão ZIP
 * Alternativa simples sem FFmpeg
 */

const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

const videosDir = path.join(__dirname, 'public', 'videos');
const outputDir = path.join(__dirname, 'public', 'videos-compressed');

// Criar diretório de saída se não existir
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Listar arquivos de vídeo
const videoFiles = fs.readdirSync(videosDir).filter(file => 
  file.endsWith('.mp4') && !file.includes('compressed')
);

console.log(`📹 Encontrados ${videoFiles.length} arquivos de vídeo para comprimir\n`);

videoFiles.forEach(file => {
  const filePath = path.join(videosDir, file);
  const stats = fs.statSync(filePath);
  const fileSizeMB = (stats.size / (1024 * 1024)).toFixed(2);
  
  console.log(`📦 Comprimindo: ${file} (${fileSizeMB} MB)...`);
  
  // Criar arquivo ZIP comprimido
  const output = fs.createWriteStream(path.join(outputDir, `${file}.zip`));
  const archive = archiver('zip', { zlib: { level: 9 } });
  
  output.on('close', () => {
    const compressedStats = fs.statSync(path.join(outputDir, `${file}.zip`));
    const compressedSizeMB = (compressedStats.size / (1024 * 1024)).toFixed(2);
    const reduction = (((stats.size - compressedStats.size) / stats.size) * 100).toFixed(1);
    console.log(`✅ ${file} → ${compressedSizeMB} MB (redução: ${reduction}%)\n`);
  });
  
  archive.on('error', (err) => {
    console.error(`❌ Erro ao comprimir ${file}:`, err.message);
  });
  
  archive.pipe(output);
  archive.file(filePath, { name: file });
  archive.finalize();
});

console.log(`\n💾 Arquivos comprimidos em: ${outputDir}`);
console.log('📝 Use os arquivos .zip.mp4 para fazer push ao GitHub');
