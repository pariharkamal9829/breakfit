const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

const qrConfigs = [
  {
    name: 'qr-muesli-report',
    url: 'https://tracesam.varnianalyticallabs.in/RD?_=OTY2MDQ=',
    output: path.join(__dirname, '../public/qr-muesli-report.png')
  },
  {
    name: 'qr-beans-report',
    url: 'https://tracesam.varnianalyticallabs.in/RD?_=OTY2MDU=',
    output: path.join(__dirname, '../public/qr-beans-report.png')
  }
];

async function generateQRCodes() {
  console.log('🔄 Generating QR codes...\n');

  for (const config of qrConfigs) {
    try {
      await QRCode.toFile(config.output, config.url, {
        width: 400,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        },
        errorCorrectionLevel: 'H'
      });
      console.log(`✅ Generated: ${config.name}.png`);
      console.log(`   URL: ${config.url}`);
    } catch (err) {
      console.error(`❌ Failed to generate ${config.name}:`, err.message);
    }
  }

  console.log('\n✨ QR code generation complete!');
}

generateQRCodes();
