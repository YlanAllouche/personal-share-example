async function convert(data, headers) {
  return data.map((row) => {
    let rowWithHeaders = {};
    headers.forEach((header, index) => {
      rowWithHeaders[header] = row[index];
    });
    return rowWithHeaders;
  });
}

module.exports = convert;
