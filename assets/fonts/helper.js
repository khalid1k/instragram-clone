export const getFontFamily = (beseFont = 'Inter', weight) => {
  switch (weight) {
    case '100':
      return `${baseFont}_18pt-Thin`;
    case '200':
      return `${baseFont}_24pt-Light`;
    case '300':
      return `${baseFont}_24pt-Regular`;
    case '400':
      return `${baseFont}_24pt-SemiBold`;
    case '500':
      return `${baseFont}_24pt-Bold`;
    case '600':
      return `${baseFont}_24pt-ExtraBold`;
    case '700':
      return `${baseFont}_18pt-Thin`;
    case '800':
      return `${baseFont}_18pt-Thin`;
    case '900':
      return `${baseFont}_18pt-Thin`;
  }
};
