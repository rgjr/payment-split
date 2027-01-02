export const shownPart = (code: string) => {
  return (
    code.split('// #region shown')[1]?.split('// #endregion')[0]?.trim() ?? ''
  );
};
