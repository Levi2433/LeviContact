export const fullName = (v) => /^[\p{L}'’‘ʻ-]{2,}(\s+[\p{L}'’‘ʻ-]{2,})+$/u.test(v.trim());
export const FILE_TYPES = /\.(pdf|png|jpe?g|svg|webp|gif|heic|docx?|pptx?|xlsx?|odt|txt|csv|zip|rar|html|css|jsx?|tsx?|json|py)$/i;
export const ACCEPT = ".pdf,.png,.jpg,.jpeg,.svg,.webp,.gif,.heic,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.odt,.txt,.csv,.zip,.rar,.html,.css,.js,.jsx,.ts,.tsx,.json,.py";
export const MAX = 4 * 1024 * 1024; // Vercel limiti 4.5 MB

export const checkFiles = (list) =>
  !list.length ? "needFile"
    : list.length > 10 ? "errCount"
    : list.some((f) => !FILE_TYPES.test(f.name)) ? "errType"
    : list.some((f) => f.size === 0) ? "errEmpty"
    : list.some((f) => f.size > MAX) ? "tooBig" : "";

export const checkComment = (v) => (v.trim().length < 5 || !/\p{L}/u.test(v) ? "errMsg" : "");