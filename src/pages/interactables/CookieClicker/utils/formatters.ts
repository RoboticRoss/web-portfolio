export function formatBits(num: number): string {
  if (num >= 1073741824) {
    return (num / 1073741824).toFixed(2) + ' GiB'
  }
  if (num >= 1048576) {
    return (num / 1048576).toFixed(2) + ' MiB'
  }
  if (num >= 1024) {
    return (num / 1024).toFixed(2) + ' KiB'
  }
  // Show decimals for values less than 1, otherwise show as integer
  if (num < 1 && num > 0) {
    return num.toFixed(1) + ' b'
  }
  return Math.floor(num).toString() + ' b'
}

export function formatBinary(num: number): string {
  return num.toString(2)
}

export function formatHex(num: number): string {
  return '0x' + num.toString(16).toUpperCase()
}




