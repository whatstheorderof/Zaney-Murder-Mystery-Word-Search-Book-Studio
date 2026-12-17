const crcTable = Uint32Array.from({ length: 256 }, (_, index) => {
  let crc = index;
  for (let bit = 0; bit < 8; bit += 1) crc = crc & 1 ? (crc >>> 1) ^ 0xedb88320 : crc >>> 1;
  return crc;
});

function crc32(bytes) {
  let crc = 0xffffffff;
  for (const byte of bytes) crc = crcTable[(crc ^ byte) & 255] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function zipHeader(length, signature) {
  const view = new DataView(new ArrayBuffer(length));
  view.setUint32(0, signature, true);
  return view;
}

// PDFs are already compressed. ZIP store mode keeps packaging small and browser-native.
export async function zipFiles(files) {
  const body = [];
  const directory = [];
  const encoder = new TextEncoder();
  const utf8 = 0x0800;
  const dosDate = 33; // 1980-01-01
  let offset = 0;
  let directorySize = 0;
  for (const { name, blob } of files) {
    const filename = encoder.encode(name);
    const data = new Uint8Array(await blob.arrayBuffer());
    const checksum = crc32(data);

    const local = zipHeader(30, 0x04034b50);
    local.setUint16(4, 20, true);
    local.setUint16(6, utf8, true);
    local.setUint16(12, dosDate, true);
    local.setUint32(14, checksum, true);
    local.setUint32(18, data.length, true);
    local.setUint32(22, data.length, true);
    local.setUint16(26, filename.length, true);
    body.push(local.buffer, filename, data);

    const central = zipHeader(46, 0x02014b50);
    central.setUint16(4, 20, true);
    central.setUint16(6, 20, true);
    central.setUint16(8, utf8, true);
    central.setUint16(14, dosDate, true);
    central.setUint32(16, checksum, true);
    central.setUint32(20, data.length, true);
    central.setUint32(24, data.length, true);
    central.setUint16(28, filename.length, true);
    central.setUint32(42, offset, true);
    directory.push(central.buffer, filename);
    offset += local.byteLength + filename.length + data.length;
    directorySize += central.byteLength + filename.length;
  }

  const end = zipHeader(22, 0x06054b50);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, directorySize, true);
  end.setUint32(16, offset, true);
  return new Blob([...body, ...directory, end.buffer], { type: "application/zip" });
}
